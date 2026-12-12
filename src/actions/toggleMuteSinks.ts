import type { PulseAudio } from 'pulseaudio-js'

import { CompanionActionDefinition, createModuleLogger } from '@companion-module/base'

import type { PulseAudioSink } from '../models/index.js'
import { generateSinkDropdown } from '../options/index.js'
import { ACTION_ID_TOGGLE_MUTE_SINKS, Actions } from './index.js'

const logger = createModuleLogger('toggleMuteSinks')

export function toggleMuteSinks(
	client: PulseAudio,
	sinks: PulseAudioSink[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_TOGGLE_MUTE_SINKS]> {
	return {
		name: 'Toggle Mute State for Sinks',
		options: [generateSinkDropdown(sinks)],
		hasResult: true,
		async callback(event) {
			return await Promise.all(
				event.options.sinkIDs.map(async (id) => {
					const info = await client.getSinkInfo(id)
					const mute = info?.mute
					if (typeof mute !== 'boolean') {
						logger.warn(`Unknown return type from PulseAudio GetSinkInfo for ${id}: ${info}`)
						return null
					}
					await client.setSinkMute(!mute, id)
					return !mute
				}),
			)
		},
	}
}

export default toggleMuteSinks
