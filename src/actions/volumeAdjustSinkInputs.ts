import type { PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSinkInput } from '../models/index.js'
import { adjustmentPercentageOption, generateSinkInputDropdown } from '../options/index.js'
import { adjustedVolume } from '../volume.js'

import { ACTION_ID_VOLUME_ADJUST_SINK_INPUTS, Actions } from './index.js'

export function volumeAdjustSinkInputs(
	client: PulseAudio,
	sinkInputs: PulseAudioSinkInput[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_VOLUME_ADJUST_SINK_INPUTS]> {
	return {
		name: 'Adjust Volume for Sink Inputs',
		options: [adjustmentPercentageOption, generateSinkInputDropdown(sinkInputs)],
		hasResult: true,
		async callback(event) {
			return await Promise.all(
				sinkInputs
					.filter(({ index }) => event.options.sinkInputs.includes(index))
					.map(async ({ volume, index }) => {
						const newVolume = volume.map(adjustedVolume(event.options.adjustmentPercentage))
						await client.setSinkInputVolume(index, newVolume)
						return newVolume
					}),
			)
		},
	}
}

export default volumeAdjustSinkInputs
