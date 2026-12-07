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
				sources
					.filter(({ index }) => event.options.sourceIDs.includes(index))
					.map(
						async ({ volume, index }) =>
							await client.setSourceVolume(
								volume.current.map(() => percentToVolume(resolvedVolume)),
								index,
							),
					),
			)
		},
	}
}

export default setVolumeSources
