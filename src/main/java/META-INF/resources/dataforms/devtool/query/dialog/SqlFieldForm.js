/**
 * @fileOverview {@link SqlFieldForm}クラスを記述したファイルです。
 */
'use strict';
// import { JsonResponse } from '../../../response/JsonResponse.js';
// import { MessagesUtil } from '../../../util/MessagesUtil.js';
// import { ValidationError } from '../../../validator/ValidationError.js';
import { OkCancelForm } from '../../../dialog/okcancel/OkCancelForm.js';
/**
 * @class SqlFieldForm
 *
 * @extends OkCancelForm
 */
export class SqlFieldForm extends OkCancelForm {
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
        // 独自のボタン(id="webMethodButton")を追加しサーバサイドのメソッドを呼び出す場合は以下の様にしてください。
        this.get("fieldId").on("change", (ev) => {
            this.onChangeFieldId(ev);
            return false;
        });
    }
    /**
     * フィールドIDの変更処理。
     */
    onChangeFieldId(ev) {
        logger.log("ev=", ev);
        const clsname = this.get("newFieldClassName").val();
        if (clsname.length == 0) {
            let v = $(ev.currentTarget).val();
            if (v.length > 0) {
                v = v.charAt(0).toUpperCase() + v.slice(1) + "Field";
                this.get("newFieldClassName").val(v);
            }
        }
    }
}
