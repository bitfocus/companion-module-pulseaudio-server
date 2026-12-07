import type { PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSinkInput } from '../models/index.js'
import { generateSinkInputDropdown } from '../options/index.js'

import { ACTION_ID_TOGGLE_MUTE_SINK_INPUTS, Actions } from './index.js'

export function toggleMuteSinkInputs(
	client: PulseAudio,
	sinkInputs: PulseAudioSinkInput[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_TOGGLE_MUTE_SINK_INPUTS]> {
	return {
		name: 'Toggle Mute State for Sink Inputs',
		options: [generateSinkInputDropdown(sinkInputs)],
		async callback(event) {
			await Promise.all(
				sinkInputs
					.filter(({ properties: { application } }) =>
						event.options.sinkInputApplicationNames.includes(application.name),
					)
					.map(async ({ index, muted }) => await client.setSinkInputMute(index, !muted)),
			)
		},
	}
}

export default toggleMuteSinkInputs
