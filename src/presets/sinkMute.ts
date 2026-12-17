import { combineRgb, CompanionPresetDefinition } from '@companion-module/base'

import { ACTION_ID_TOGGLE_MUTE_SINKS } from '../actions/index.js'
import { FEEDBACK_ID_SINKS_MUTED } from '../feedbacks/index.js'
import { ModuleSchema } from '../index.js'

const sinkMutePreset: CompanionPresetDefinition<ModuleSchema> = {
	type: 'simple',
	name: 'Sink Mute',
	style: {
		text: 'Output Mute',
		size: '18',
		color: combineRgb(255, 255, 255),
		bgcolor: combineRgb(0, 0, 0),
	},
	steps: [
		{
			down: [
				{
					actionId: ACTION_ID_TOGGLE_MUTE_SINKS,
					options: { sinkIDs: [] },
				},
			],
			up: [],
		},
	],
	feedbacks: [
		{
			feedbackId: FEEDBACK_ID_SINKS_MUTED,
			options: { sinkIDs: [] },
			style: {
				bgcolor: combineRgb(255, 0, 0),
				color: combineRgb(255, 255, 255),
				text: 'Output Muted',
			},
		},
	],
}

export default sinkMutePreset
