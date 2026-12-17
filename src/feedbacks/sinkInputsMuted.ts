import { combineRgb } from '@companion-module/base'
import type { CompanionFeedbackDefinition } from '@companion-module/base'

import { generateSinkInputDropdown, muteStateOption } from '../options/index.js'
import type { PulseAudioSinkInput } from '../models/index.js'
import type { Feedbacks } from './index.js'

export function sinkInputsMuted(
	sinkInputs: PulseAudioSinkInput[],
): CompanionFeedbackDefinition<Feedbacks['sinkInputsMuted']> {
	return {
		name: 'Sink Inputs Muted',
		type: 'boolean',
		defaultStyle: {
			bgcolor: combineRgb(255, 0, 0),
			color: combineRgb(255, 255, 255),
			text: 'App Muted',
		},
		options: [generateSinkInputDropdown(sinkInputs), muteStateOption],
		callback(event) {
			return sinkInputs
				.filter(({ index }) => event.options.sinkInputs.includes(index))
				.every(({ muted }) => muted === event.options.muteState)
		},
	}
}

export default sinkInputsMuted
