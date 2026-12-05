/**
 * @fileOverview UpdateSqlFormクラスを記述したファイルです。
 */
'use strict';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { StringUtil } from '../../../util/StringUtil.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { Form } from '../../../controller/Form.js';
/**
 * @class UpdateSqlForm
 *
 * @extends Form
 */
export class UpdateSqlForm extends Form {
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
        this.get('generateSqlButton').on('click', () => {
            void this.generateSql();
            return false;
        });
        this.get('updateButton').on('click', () => {
            void this.update();
            return false;
        });
    }
    /**
     * SQL作成用バリデーション。
     * @return バリデーション結果。
     */
    validateForGenerateSql() {
        const pname = this.get('packageName').val();
        const clsname = this.get('tableClassName').val();
        if (StringUtil.isBlank(pname) || StringUtil.isBlank(clsname)) {
            return false;
        }
        else {
            return true;
        }
    }
    /**
     * SQLの作成処理。
     */
    async generateSql() {
        try {
            const sql = this.get('sql').val();
            if (sql.length > 0) {
                const yes = await currentPage.confirm(null, MessagesUtil.getMessage('confirm.updatesql'));
                if (!yes) {
                    return;
                }
            }
            if (this.validateForGenerateSql()) {
                const r = await this.submit('generateSql');
                const dataforms = this.parent;
                dataforms.resetErrorStatus();
                if (r.status == JsonResponse.SUCCESS) {
                    logger.dir(r);
                    this.get('sql').val(r.result);
                }
                else {
                    dataforms.setErrorInfo(this.getValidationResult(r), this);
                }
            }
            else {
                const msg = MessagesUtil.getMessage('error.requiredtableclass');
                await currentPage.alert(null, msg);
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * 更新処理。
     */
    async update() {
        try {
            if (this.validate()) {
                const r = await this.submit('update');
                const dataforms = this.parent;
                dataforms.resetErrorStatus();
                if (r.status == JsonResponse.SUCCESS) {
                    logger.dir(r);
                    await currentPage.alert(null, r.result);
                }
                else if (r.status == JsonResponse.INVALID) {
                    dataforms.setErrorInfo(this.getValidationResult(r), this);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
