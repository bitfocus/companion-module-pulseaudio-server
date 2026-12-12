import { CompanionInputFieldCheckbox } from '@companion-module/base'

const activeStateOption: CompanionInputFieldCheckbox<'activeState'> = {
	id: 'activeState',
	type: 'checkbox',
	label: 'Is Active',
	default: true,
}

export default activeStateOption
