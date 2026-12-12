import type { PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSource } from '../models/index.js'
import { generateSourceDropdown, muteStateOption } from '../options/index.js'

import { ACTION_ID_SET_MUTE_SOURCES, Actions } from './index.js'

export function setMuteSources(
	client: PulseAudio,
	sources: PulseAudioSource[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_SET_MUTE_SOURCES]> {
	return {
		name: 'Set Mute State for Sources',
		options: [muteStateOption, generateSourceDropdown(sources)],
		async callback(event) {
			await Promise.all(
				event.options.sourceIDs.map(async (id) => await client.setSourceMute(event.options.muteState, id)),
			)
		},
	}
}

export default setMuteSources
