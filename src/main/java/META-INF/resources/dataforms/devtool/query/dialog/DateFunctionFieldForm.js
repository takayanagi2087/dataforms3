/**
 * @fileOverview {@link DateFunctionFieldForm}クラスを記述したファイルです。
 */
'use strict';
// import { JsonResponse } from '../../../response/JsonResponse.js';
// import { MessagesUtil } from '../../../util/MessagesUtil.js';
// import { ValidationError } from '../../../validator/ValidationError.js';
import { OkCancelForm } from '../../../dialog/okcancel/OkCancelForm.js';
/**
 * @class DateFunctionFieldForm
 *
 * @extends OkCancelForm
 */
export class DateFunctionFieldForm extends OkCancelForm {
    /**
     * フィールドクラス。
     */
    fclass = null;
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
        /*
                this.get("webMethodButton").on("click", () => {
                    this.callWebMethod();
                    return false;
                });
        */
    }
    /**
     * フィールドクラス。
     * @param fclass フィールドクラス名。
     */
    setFieldMode(fclass) {
        this.fclass = fclass;
        if ("jp.dataforms.fw.field.sqlfunc.ExtractField" == this.fclass) {
            this.find("div.addValue").hide();
        }
        else {
            this.find("div.addValue").show();
        }
    }
    onOkButton() {
        if ("jp.dataforms.fw.field.sqlfunc.ExtractField" == this.fclass) {
            this.get("addValue").val("");
        }
    }
}
