import { percentToVolume, PulseAudio } from 'pulseaudio-js'

import type { CompanionActionDefinition } from '@companion-module/base'

import type { PulseAudioSink } from '../models/index.js'
import { generateSinkDropdown, volumePercentageOption } from '../options/index.js'

import { ACTION_ID_SET_VOLUME_SINKS, Actions } from './index.js'

export function setVolumeSinks(
	client: PulseAudio,
	sinks: PulseAudioSink[],
): CompanionActionDefinition<Actions[typeof ACTION_ID_SET_VOLUME_SINKS]> {
	return {
		name: 'Set Volume for Sinks',
		options: [volumePercentageOption, generateSinkDropdown(sinks)],
		async callback(event) {
			const resolvedVolume = event.options.volumePercentage
			await Promise.all(
				event.options.sinkIDs.map(async (value) => await client.setSinkVolume(percentToVolume(resolvedVolume), value)),
			)
		},
	}
}

export default setVolumeSinks
