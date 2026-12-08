import { PulseAudio, volumeToPercent } from 'pulseaudio-js'
import type { CompanionVariableDefinitions, JsonArray } from '@companion-module/base'

import type { PulseAudioSink, PulseAudioSinkInput, PulseAudioSource } from './models/index.js'

export type VariableDefinition = {
	SERVER_NAME: string
	SERVER_VERSION: string
	SERVER_USERNAME: string
	SERVER_HOSTNAME: string
	DEFAULT_SINK_NAME: string
	DEFAULT_SINK_DESCRIPTION: string
	DEFAULT_SINK_VOLUME: number
	DEFAULT_SINK_MUTE: boolean
	DEFAULT_SOURCE_NAME: string
	DEFAULT_SOURCE_DESCRIPTION: string
	DEFAULT_SOURCE_VOLUME: number
	DEFAULT_SOURCE_MUTE: boolean
	sources: JsonArray
	sinks: JsonArray
	sinkInputs: JsonArray
}

export const variableDefinitions: CompanionVariableDefinitions<VariableDefinition> = {
	SERVER_NAME: { name: 'Server Name' },
	SERVER_VERSION: { name: 'Server Version' },
	SERVER_USERNAME: { name: 'Server Username' },
	SERVER_HOSTNAME: { name: 'Server Hostname' },
	DEFAULT_SINK_NAME: { name: 'Default Sink Name' },
	DEFAULT_SINK_DESCRIPTION: { name: 'Default Sink Description' },
	DEFAULT_SINK_VOLUME: { name: 'Default Sink Volume Percentage' },
	DEFAULT_SINK_MUTE: { name: 'Default Sink Muted' },
	DEFAULT_SOURCE_NAME: { name: 'Default Source Name' },
	DEFAULT_SOURCE_DESCRIPTION: { name: 'Default Source Description' },
	DEFAULT_SOURCE_VOLUME: { name: 'Default Source Volume Percentage' },
	DEFAULT_SOURCE_MUTE: { name: 'Default Source Muted' },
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
		paClient.getSourceInfo() as Promise<PulseAudioSource>,
		paClient.getSinkInfo() as Promise<PulseAudioSink>,
	])
	return {
		SERVER_NAME: serverInfo.name,
		SERVER_VERSION: serverInfo.version,
		SERVER_USERNAME: serverInfo.username,
		SERVER_HOSTNAME: serverInfo.hostname,
		DEFAULT_SOURCE_NAME: defaultSource.name,
		DEFAULT_SOURCE_DESCRIPTION: defaultSource.description,
		DEFAULT_SOURCE_VOLUME: volumeToPercent(defaultSource.volume.current[0]),
		DEFAULT_SOURCE_MUTE: defaultSource.mute,
		DEFAULT_SINK_NAME: defaultSink.name,
		DEFAULT_SINK_DESCRIPTION: defaultSink.description,
		DEFAULT_SINK_VOLUME: volumeToPercent(defaultSink.volume.current[0]),
		DEFAULT_SINK_MUTE: defaultSink.mute,
		sources: sources,
		sinks: sinks,
		sinkInputs: sinkInputs as JsonArray,
	}
}
