/**
 * @fileOverview {@link MasterSingleSelectField}クラスを記述したファイルです。
 */

'use strict';

import { SingleSelectField } from './SingleSelectField.js';

/**
 * @class MasterSingleSelectField
 *
 * @extends SingleSelectField
 */
export class MasterSingleSelectField extends SingleSelectField {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach() {
		super.attach();
	}
}

