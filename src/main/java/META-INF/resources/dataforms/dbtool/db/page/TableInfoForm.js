/**
 * @fileOverview TableInfoFormクラスを記述したファイルです。
 */
'use strict';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { Form } from '../../../controller/Form.js';
/**
 * @class TableInfoForm
 * テーブル情報フォームクラス。
 * <pre>
 * テーブル情報を表示するためのフォームです。
 * </pre>
 * @extends Form
 */
export class TableInfoForm extends Form {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントフォームとの対応付けを行います。
     *
     */
    attach() {
        super.attach();
        this.get('initTableButton').on("click", () => {
            void this.initTable();
        });
        this.get('updateTableButton').on("click", () => {
            void this.updateTable();
        });
        this.get('dropTableButton').on("click", () => {
            void this.dropTable();
        });
        this.get('closeButton').on("click", () => {
            const dialog = this.parent;
            dialog.close();
        });
    }
    /**
     * フォームデータの設定を行います。
     * @param formData フォームデータ。
     */
    setFormData(formData) {
        super.setFormData(formData);
        if (formData.tableExists) {
            this.get('dropTableButton').prop('disabled', false);
        }
        else {
            this.get('dropTableButton').prop('disabled', true);
        }
    }
    /**
     * クエリ結果リストのクラス情報を更新します。
     * @param result クラス情報。
     */
    updateTableInfo(result) {
        const page = this.parent.parent;
        const resultForm = page.getComponent('queryResultForm');
        resultForm.updateTableInfo(result);
    }
    /**
     * DBテーブルの初期化を行います。
     */
    async initTable() {
        try {
            const systemName = MessagesUtil.getMessage('message.systemname');
            if (await currentPage.confirm(systemName, MessagesUtil.getMessage('message.initTableConfirm'))) {
                const clsname = this.get('className').html();
                const p = 'className=' + clsname;
                const method = this.getWebMethod('initTable');
                const result = await method.execute(p);
                if (result.status == JsonResponse.SUCCESS) {
                    this.setFormData(result.result);
                    this.updateTableInfo(result.result);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * DBテーブルの削除を行います。
     */
    async dropTable() {
        try {
            const systemName = MessagesUtil.getMessage('message.systemname');
            if (await currentPage.confirm(systemName, MessagesUtil.getMessage('message.dropTableConfirm'))) {
                const clsname = this.get('className').html();
                const p = 'className=' + clsname;
                const method = this.getWebMethod('dropTable');
                const result = await method.execute(p);
                if (result.status == JsonResponse.SUCCESS) {
                    this.setFormData(result.result);
                    this.updateTableInfo(result.result);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * DBテーブルの再構築を行います。
     */
    async updateTable() {
        try {
            const systemName = MessagesUtil.getMessage('message.systemname');
            if (await currentPage.confirm(systemName, MessagesUtil.getMessage('message.updateTableConfirm'))) {
                const clsname = this.get('className').html();
                const p = 'className=' + clsname;
                const method = this.getWebMethod('updateTable');
                const result = await method.execute(p);
                if (result.status == JsonResponse.SUCCESS) {
                    this.setFormData(result.result);
                    this.updateTableInfo(result.result);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
