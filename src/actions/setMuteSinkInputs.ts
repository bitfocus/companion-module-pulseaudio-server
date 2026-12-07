import type { PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSinkInput } from '../models/index.js'
import { generateSinkInputDropdown, muteStateOption } from '../options/index.js'

import { ACTION_ID_SET_MUTE_SINK_INPUTS, Actions } from './index.js'

export function setMuteSinkInputs(
	client: PulseAudio,
	sinkInputs: PulseAudioSinkInput[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_SET_MUTE_SINK_INPUTS]> {
	return {
		name: 'Set Mute State for Sink Input',
		options: [muteStateOption, generateSinkInputDropdown(sinkInputs)],
		async callback(event) {
			await Promise.all(
				sinkInputs
					.filter(({ properties: { application } }) =>
						event.options.sinkInputApplicationNames.includes(application.name),
					)
					.map(async ({ index }) => await client.setSinkInputMute(index, event.options.muteState)),
			)
		},
	}
}

export default setMuteSinkInputs
