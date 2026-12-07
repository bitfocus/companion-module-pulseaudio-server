import type { PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSink } from '../models/index.js'
import { generateSinkDropdown, muteStateOption } from '../options/index.js'

import { ACTION_ID_SET_MUTE_SINKS, Actions } from './index.js'

export function setMuteSinks(
	client: PulseAudio,
	sinks: PulseAudioSink[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_SET_MUTE_SINKS]> {
	return {
		name: 'Set Mute State for Sinks',
		options: [muteStateOption, generateSinkDropdown(sinks)],
		async callback(event) {
			await Promise.all(event.options.sinkIDs.map(async (id) => await client.setSinkMute(event.options.muteState, id)))
		},
	}
}

export default setMuteSinks
