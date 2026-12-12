import type { PulseAudio } from 'pulseaudio-js'

import { CompanionActionDefinition, createModuleLogger } from '@companion-module/base'

import type { PulseAudioSource } from '../models/index.js'
import { generateSourceDropdown } from '../options/index.js'
import { ACTION_ID_TOGGLE_MUTE_SOURCES, Actions } from './index.js'

const logger = createModuleLogger('toggleMuteSources')

function toggleMuteSources(
	client: PulseAudio,
	sources: PulseAudioSource[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_TOGGLE_MUTE_SOURCES]> {
	return {
		name: 'Toggle Mute State for Sources',
		options: [generateSourceDropdown(sources)],
		hasResult: true,
		async callback(event) {
			return await Promise.all(
				event.options.sourceIDs.map(async (id) => {
					const info = await client.getSourceInfo(id)
					const mute = info?.mute
					if (typeof mute !== 'boolean') {
						logger.warn(`Unknown return type from PulseAudio GetSourceInfo for ${id}: ${info}`)
						return null
					}
					await client.setSourceMute(!mute, id)
					return !mute
				}),
			)
		},
	}
}

export default toggleMuteSources
