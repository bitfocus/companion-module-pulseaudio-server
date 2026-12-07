import { combineRgb } from '@companion-module/base'
import type { CompanionFeedbackDefinition } from '@companion-module/base'

import { generateSinkDropdown } from '../options/index.js'
import type { PulseAudioSink } from '../models/index.js'
import type { Feedbacks } from './index.js'

export function sinksMuted(sinks: PulseAudioSink[]): CompanionFeedbackDefinition<Feedbacks['sinksMuted']> {
	return {
		name: 'Sinks Muted',
		type: 'boolean',
		defaultStyle: {
			bgcolor: combineRgb(255, 0, 0),
			color: combineRgb(255, 255, 255),
			text: 'Output Muted',
		},
		options: [generateSinkDropdown(sinks)],
		callback: ({ options }) => sinks.filter(({ name }) => options.sinkIDs.includes(name)).every(({ mute }) => mute),
	}
}

export default sinksMuted
