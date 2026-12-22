/**
 * @fileOverview {@link ExportWebResourceQueryForm}クラスを記述したファイルです。
 */
'use strict';
// import { MessagesUtil } from '../../../util/MessagesUtil.js';
// import { ValidationError } from '../../../validator/ValidationError.js';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { QueryForm } from '../../../controller/QueryForm.js';
/**
 * @class ExportWebResourceQueryForm
 *
 * @extends QueryForm
 */
export class ExportWebResourceQueryForm extends QueryForm {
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
        this.get("exportTslibButton").on("click", () => {
            logger.log("exportTslibButton");
            this.onExportTsLib();
            return false;
        });
    }
    /**
     * TypeScriptライブラリをプロジェクトにエクスポートします。
     */
    async onExportTsLib() {
        try {
            if (this.validate()) {
                const df = this.parent;
                const r = await this.submit("exportTsLib");
                df.resetErrorStatus();
                if (r.status == JsonResponse.SUCCESS) {
                    logger.dir(r);
                }
                else {
                    df.setErrorInfo(this.getValidationResult(r), this);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
