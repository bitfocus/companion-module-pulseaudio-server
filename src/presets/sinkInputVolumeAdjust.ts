import { combineRgb, CompanionPresetDefinition } from '@companion-module/base'

import { ACTION_ID_VOLUME_ADJUST_SINK_INPUTS } from '../actions/index.js'
import { FEEDBACK_ID_SINK_INPUTS_ACTIVE } from '../feedbacks/index.js'
import { ModuleSchema } from '../index.js'

const sinkInputVolumeAdjustPreset: CompanionPresetDefinition<ModuleSchema> = {
	type: 'simple',
	name: 'Sink Input Volume Adjust',
	style: {
		text: '-10%',
		size: 'auto',
		color: combineRgb(255, 255, 255),
		bgcolor: combineRgb(0, 0, 0),
	},
	steps: [
		{
			down: [
				{
					actionId: ACTION_ID_VOLUME_ADJUST_SINK_INPUTS,
					options: {
						sinkInputApplicationNames: [],
						adjustmentPercentage: -10,
					},
				},
			],
			up: [],
		},
	],
	feedbacks: [
		{
			feedbackId: FEEDBACK_ID_SINK_INPUTS_ACTIVE,
			options: {
				sinkInputApplicationNames: [],
				activeState: true,
			},
			style: {
				text: '-',
			},
		},
	],
}

export default sinkInputVolumeAdjustPreset
