import { PulseAudio } from 'pulseaudio-js'
import type { CompanionVariableDefinitions, JsonArray, JsonObject } from '@companion-module/base'

import type { PulseAudioSink, PulseAudioSinkInput, PulseAudioSource } from './models/index.js'

export type VariableDefinition = {
	server: JsonObject
	default_sink: JsonObject
	default_source: JsonObject
	sources: JsonArray
	sinks: JsonArray
	sinkInputs: JsonArray
}

export const variableDefinitions: CompanionVariableDefinitions<VariableDefinition> = {
	server: { name: 'Server Info' },
	default_sink: { name: 'Default Sink' },
	default_source: { name: 'Default Source' },
	sources: { name: 'Source List' },
	sinks: { name: 'Sink List' },
	sinkInputs: { name: 'Sink Input List' },
}

export async function getVariableValues(
	paClient: PulseAudio,
	sources: PulseAudioSource[],
	sinks: PulseAudioSink[],
	sinkInputs: PulseAudioSinkInput[],
): Promise<VariableDefinition> {
	const [serverInfo, defaultSource, defaultSink] = await Promise.all([
		paClient.getServerInfo(),
		paClient.getSourceInfo() as Promise<JsonObject>,
		paClient.getSinkInfo() as Promise<JsonObject>,
	])
	defaultSource.latency = Object.fromEntries(
		Object.entries(defaultSource.latency ?? {}).map(([k, v]) => {
			return [k, String(v)]
		}),
	)
	defaultSink.latency = Object.fromEntries(
		Object.entries(defaultSink.latency ?? {}).map(([k, v]) => {
			return [k, String(v)]
		}),
	)
	return {
		server: serverInfo as any as JsonObject,
		default_sink: defaultSink,
		default_source: defaultSource,
		sources: sources,
		sinks: sinks,
		sinkInputs: sinkInputs as JsonArray,
	}
}
