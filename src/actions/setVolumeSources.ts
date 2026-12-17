import { percentToVolume, PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSource } from '../models/index.js'
import { generateSourceDropdown, volumePercentageOption } from '../options/index.js'

import { ACTION_ID_SET_VOLUME_SOURCES, Actions } from './index.js'

export function setVolumeSources(
	client: PulseAudio,
	sources: PulseAudioSource[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_SET_VOLUME_SOURCES]> {
	return {
		name: 'Set Volume for Sources',
		options: [volumePercentageOption, generateSourceDropdown(sources)],
		async callback(event) {
			const resolvedVolume = event.options.volumePercentage
			await Promise.all(
				event.options.sourceIDs.map(
					async (index) => await client.setSourceVolume(percentToVolume(resolvedVolume), index),
				),
			)
		},
	}
}

export default setVolumeSources
