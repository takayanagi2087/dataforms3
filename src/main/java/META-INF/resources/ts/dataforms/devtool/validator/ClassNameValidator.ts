/**
 * @fileOverview {@link ClassNameValidator}クラスを記述したファイルです。
 */

'use strict';

import { MessagesUtil } from '../../util/MessagesUtil.js';
import { RegexpValidator } from '../../validator/RegexpValidator.js';

/**
 * @class ClassNameValidator
 *
 * @extends RegexpValidator
 */

export class ClassNameValidator extends RegexpValidator {
	/**
	 * クラスタイプ。
	 */
	declare classType: string;

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach():void {
		super.attach();
	}

	/**
	 * エラーメッセージを取得します。
	 * @returns {String} エラーメッセージ。
	 */
	public override getMessage(dspname: string): string {
		return MessagesUtil.getMessage(this.messageKey, dspname, this.classType);
	}
}

