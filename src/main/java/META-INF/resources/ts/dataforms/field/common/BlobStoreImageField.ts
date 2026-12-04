/**
 * @fileOverview {@link BlobStoreImageField}クラスを記述したファイルです。
 */

'use strict';

import { ImageField } from './ImageField.js';


/**
 * @class BlobStoreImageField
 * BLOB保存画像ファイルアップロードフィールドクラス。
 * @extends FileObjectField
 * @deprecated UploadFieldに移行してください。
 */
export class BlobStoreImageField extends ImageField {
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
