import { PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSource } from '../models/index.js'
import { adjustmentPercentageOption, generateSourceDropdown } from '../options/index.js'
import { adjustedVolume } from '../volume.js'

import { ACTION_ID_ADJUST_VOLUME_SOURCES, Actions } from './index.js'

export function adjustVolumeSources(
	client: PulseAudio,
	sources: PulseAudioSource[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_ADJUST_VOLUME_SOURCES]> {
	return {
		name: 'Adjust Volume for Sources',
		options: [adjustmentPercentageOption, generateSourceDropdown(sources)],
		hasResult: true,
		async callback(event) {
			const resolvedAdjustment = event.options.adjustmentPercentage
			return await Promise.all(
				sources
					.filter(({ index }) => event.options.sourceIDs.includes(index))
					.map(async ({ volume, index }) => {
						const newVolume = volume.current.map(adjustedVolume(resolvedAdjustment))
						await client.setSourceVolume(newVolume, index)
						return newVolume
					}),
			)
		},
	}
}

export default adjustVolumeSources
