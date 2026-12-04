/**
 * @fileOverview {@link FolderStoreAudioField}クラスを記述したファイルです。
 */

'use strict';

import { AudioField } from './AudioField.js';

/**
 * @class FolderStoreAudioField
 *
 * @extends AudioField
 * @deprecated UploadFieldに移行してください。
 */
export class FolderStoreAudioField extends AudioField {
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

