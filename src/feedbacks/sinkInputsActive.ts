import type { CompanionFeedbackDefinition } from '@companion-module/base'

import { generateSinkInputDropdown, activeStateOption } from '../options/index.js'
import type { PulseAudioSinkInput } from '../models/index.js'
import type { Feedbacks } from './index.js'

export function sinkInputsActive(
	sinkInputs: PulseAudioSinkInput[],
): CompanionFeedbackDefinition<Feedbacks['sinkInputsActive']> {
	return {
		name: 'Sink Inputs Active',
		type: 'boolean',
		defaultStyle: {},
		options: [generateSinkInputDropdown(sinkInputs), activeStateOption],
		callback(event) {
			const matches = sinkInputs.filter(({ index }) => event.options.sinkInputs.includes(index)).length
			return event.options.activeState ? matches > 0 : matches <= 0
		},
	}
}

export default sinkInputsActive
