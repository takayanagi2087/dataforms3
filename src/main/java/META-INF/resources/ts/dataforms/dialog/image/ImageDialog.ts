/**
 * @fileOverview {@link ImageDialog}クラスを記述したファイルです。
 */

import { Dialog } from '../../controller/Dialog.js';
import { Field } from '../../field/base/Field.js';

/**
 * @class ImageDialog 画像表示ダイアログクラス。
 *
 * @extends Dialog
 * @deprecated 利用していないので将来的に削除。
 */
export class ImageDialog extends Dialog {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public attach(): void {
		super.attach();
	}

	/**
	 * 閉じる際に画像をクリアします。
	 */
	public close(): void {
		const imgfld = this.getComponent('imageForm')!.getComponent('image') as Field;
		imgfld.setValue(null);
		super.close();
	}
}
