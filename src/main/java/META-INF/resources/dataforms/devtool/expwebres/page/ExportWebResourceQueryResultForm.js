/**
 * @fileOverview ExportWebResourceQueryResultFormクラスを記述したファイルです。
 */
'use strict';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { ValidationError } from '../../../validator/ValidationError.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
/**
 * @class ExportWebResourceQueryResultForm
 *
 * @extends QueryResultForm
 */
export class ExportWebResourceQueryResultForm extends QueryResultForm {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        this.get('selAll').on('click', (ev) => {
            logger.log('selAll=' + $(ev.currentTarget).prop('checked'));
            this.selAll($(ev.currentTarget));
        });
        this.get('exportButton').on('click', () => {
            void this.exportWebRes();
        });
        this.get('selectNotExportedButton').on('click', () => {
            this.selectedNotExportedFile();
        });
    }
    /**
     * 各フィールドのバリデーションを行います。
     * @returns バリデーション結果。
     */
    validateFields() {
        const ret = super.validateFields();
        if (ret.length === 0) {
            if (this.get('forceOverwrite').prop('checked') === false) {
                const result = this.formData.queryResult;
                if (result != null) {
                    for (let i = 0; i < result.length; i++) {
                        const selid = `queryResult[${i}].sel`;
                        if (this.get(selid).prop('checked')) {
                            const efid = `queryResult[${i}].existFlag`;
                            if (this.getFieldValue(efid) === '1') {
                                ret.push(new ValidationError(`queryResult[${i}].fileName`, MessagesUtil.getMessage('error.alreadyexported', result[i].fileName)));
                            }
                        }
                    }
                }
            }
        }
        return ret;
    }
    /**
     * エクスポートされていないファイルを選択します。
     */
    selectedNotExportedFile() {
        const result = this.formData.queryResult;
        for (let i = 0; i < result.length; i++) {
            const selid = `queryResult[${i}].sel`;
            const efid = `queryResult[${i}].existFlag`;
            if (this.getFieldValue(efid) !== '1') {
                this.get(selid).prop('checked', true);
            }
        }
    }
    /**
     * Webリソースをエクスポートします。
     */
    async exportWebRes() {
        try {
            const dataforms = this.parent;
            dataforms.resetErrorStatus();
            if (this.validate()) {
                const p = this.get().serialize();
                logger.log('p=' + p);
                const r = await this.submit('exportWebResource');
                if (r != null) {
                    if (r.status === JsonResponse.SUCCESS) {
                        const systemName = MessagesUtil.getMessage('message.systemname');
                        currentPage.alert(systemName, r.result);
                    }
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * 全選択チェックボックスのイベント処理を行います。
     * @param ck チェックボックスのjQueryオブジェクト。
     *
     */
    selAll(ck) {
        if (ck.prop('checked')) {
            this.find("[id$='.sel']").prop('checked', true);
        }
        else {
            this.find("[id$='.sel']").prop('checked', false);
        }
    }
}
