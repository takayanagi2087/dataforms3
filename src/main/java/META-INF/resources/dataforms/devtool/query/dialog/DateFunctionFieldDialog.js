/**
 * @fileOverview {@link ExtractDialog}クラスを記述したファイルです。
 */
'use strict';
import { OkCancelDialog } from '../../../dialog/okcancel/OkCancelDialog.js';
/**
 * @class ExtractDialog
 *
 * @extends OkCancelDialog
 */
export class DateFunctionFieldDialog extends OkCancelDialog {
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
     * モーダル表示処理。
     * @param p パラメータ。
     * @return 入力結果。
     */
    async doModal(p) {
        const frm = this.getOkCancelForm();
        frm.setFieldMode(p.fclass);
        const fldsel = frm.getComponent("refFieldId");
        fldsel.setOptionList(p.optlist);
        return await super.doModal(p);
    }
}
