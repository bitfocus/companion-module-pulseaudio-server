import { percentToVolume, PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSinkInput } from '../models/index.js'
import { generateSinkInputDropdown, volumePercentageOption } from '../options/index.js'

import { ACTION_ID_SET_VOLUME_SINK_INPUTS, Actions } from './index.js'

export function setVolumeSinks(
	client: PulseAudio,
	sinkInputs: PulseAudioSinkInput[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_SET_VOLUME_SINK_INPUTS]> {
	return {
		name: 'Set Volume for Sink Inputs',
		options: [volumePercentageOption, generateSinkInputDropdown(sinkInputs)],
		async callback(event) {
			const resolvedVolume = event.options.volumePercentage
			await Promise.all(
				event.options.sinkInputs.map(
					async (value) => await client.setSinkInputVolume(value, percentToVolume(resolvedVolume)),
				),
			)
		},
	}
}

export default setVolumeSinks
