/**
 * @fileOverview ImportDataFormクラスを記述したファイルです。
 */
'use strict';
import { Form } from '../../../controller/Form.js';
/**
 * @class ImportDataForm
 * テーブル情報フォームクラス。
 * <pre>
 * テーブル情報を表示するためのフォームです。
 * </pre>
 * @extends Form
 */
export class ImportDataForm extends Form {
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
        this.get('importButton').on("click", () => {
            const rform = currentPage.getComponent('queryResultForm');
            const path = this.getFieldValue('pathName');
            rform.importTableData(path);
            const dialog = this.parent;
            dialog.close();
        });
    }
}
