/**
 * @fileOverview {@link ImageDialog}クラスを記述したファイルです。
 */
import { Dialog } from '../../controller/Dialog.js';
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
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
    /**
     * 閉じる際に画像をクリアします。
     */
    close() {
        const imgfld = this.getComponent('imageForm').getComponent('image');
        imgfld.setValue(null);
        super.close();
    }
}
