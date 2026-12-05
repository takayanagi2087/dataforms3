/**
 * @fileOverview {@link FieldListDialog}クラスを記述したファイルです。
 */
'use strict';
import { Dialog } from "../../../controller/Dialog.js";
/**
 * @class FieldListDialog
 *
 * @extends Dialog
 */
export class FieldListDialog extends Dialog {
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
     * ダイアログを表示します。
     * @param modal モーダル表示の場合true。
     * @param p 追加プロパティ。
     *
     */
    show(modal, p) {
        super.show(modal, p);
        const fieldListForm = this.getComponent("fieldListForm");
        logger.log("fieldListForm=", fieldListForm);
        logger.log("p=", p);
        void fieldListForm.getFieldList(p);
    }
}
