import { combineRgb } from '@companion-module/base'
import type { CompanionFeedbackDefinition } from '@companion-module/base'

import { generateSourceDropdown } from '../options/index.js'
import type { PulseAudioSource } from '../models/index.js'
import type { Feedbacks } from './index.js'

export function sourcesMuted(sources: PulseAudioSource[]): CompanionFeedbackDefinition<Feedbacks['sourcesMuted']> {
	return {
		name: 'Sources Muted',
		type: 'boolean',
		defaultStyle: {
			bgcolor: combineRgb(255, 0, 0),
			color: combineRgb(255, 255, 255),
			text: 'Input Muted',
		},
		options: [generateSourceDropdown(sources)],
		callback: ({ options }) =>
			sources.filter(({ index }) => options.sourceIDs.includes(index)).every(({ mute }) => mute),
	}
}

export default sourcesMuted
