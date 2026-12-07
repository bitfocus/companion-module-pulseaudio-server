import type { CompanionFeedbackDefinitions } from '@companion-module/base'

import type { PulseAudioSource, PulseAudioSink, PulseAudioSinkInput } from '../models/index.js'
import sinksMuted from './sinksMuted.js'
import sourcesMuted from './sourcesMuted.js'
import sinkInputsMuted from './sinkInputsMuted.js'
import sinkInputsActive from './sinkInputsActive.js'

export const FEEDBACK_ID_SINKS_MUTED = 'sinksMuted'
export const FEEDBACK_ID_SOURCES_MUTED = 'sourcesMuted'
export const FEEDBACK_ID_SINK_INPUTS_MUTED = 'sinkInputsMuted'
export const FEEDBACK_ID_SINK_INPUTS_ACTIVE = 'sinkInputsActive'

export type Feedbacks = {
	sinksMuted: { type: 'boolean'; options: { sinkIDs: string[] } }
	sourcesMuted: { type: 'boolean'; options: { sourceIDs: number[] } }
	sinkInputsMuted: { type: 'boolean'; options: { sinkInputApplicationNames: string[]; muteState: boolean } }
	sinkInputsActive: { type: 'boolean'; options: { sinkInputApplicationNames: string[]; activeState: boolean } }
}

const generateFeedbacks = (
	sources: PulseAudioSource[],
	sinks: PulseAudioSink[],
	sinkInputs: PulseAudioSinkInput[],
): CompanionFeedbackDefinitions<Feedbacks> => ({
	[FEEDBACK_ID_SINKS_MUTED]: sinksMuted(sinks),
	[FEEDBACK_ID_SOURCES_MUTED]: sourcesMuted(sources),
	[FEEDBACK_ID_SINK_INPUTS_MUTED]: sinkInputsMuted(sinkInputs),
	[FEEDBACK_ID_SINK_INPUTS_ACTIVE]: sinkInputsActive(sinkInputs),
})

export default generateFeedbacks
