/**
 * @fileOverview {@link QueryForm}クラスを記述したファイルです。
 */
import { JsonResponse } from '../response/JsonResponse.js';
import { Form } from './Form.js';
/**
 * @class QueryForm
 *
 * 問い合わせフォームクラス。
 * <pre>
 * 問い合わせの条件を入力するためのフォームです。
 * </pre>
 * @extends Form
 */
export class QueryForm extends Form {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 以下のボタンが存在した場合、イベント処理を登録します。
     * #queryButton ... 「検索」ボタンの処理.
     * #resetButton ... 「リセット」ボタンの処理.
     * </pre>
     */
    attach() {
        super.attach();
        this.get('queryButton').on("click", () => {
            void this.query();
            return false;
        });
        this.get('resetButton').on("click", () => {
            this.reset();
            return false;
        });
        this.get('exportButton').on("click", () => {
            void this.exportData();
            return false;
        });
    }
    /**
     * 問合せを行います。
     */
    async query() {
        try {
            if (this.validate()) {
                const result = await this.submit('query');
                if (result != null) {
                    const dataforms = this.parent;
                    if (dataforms != null) {
                        dataforms.resetErrorStatus();
                        if (result.status == JsonResponse.SUCCESS) {
                            const resultForm = dataforms.componentMap['queryResultForm'];
                            if (resultForm != null) {
                                this.showQueryResultForm();
                            }
                            else {
                                this.showEditForm();
                            }
                        }
                        else {
                            dataforms.setErrorInfo(this.getValidationResult(result), this);
                        }
                    }
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * 問い合わせ結果フォームに入力された検索条件を設定し、検索を行い結果を表示します。
     */
    showQueryResultForm() {
        if (this.parent != null) {
            const resultForm = this.parent.componentMap['queryResultForm'];
            if (resultForm != null) {
                this.parent.get('queryResultForm').show();
                const condition = this.get().serialize();
                resultForm.condition = condition;
                resultForm.changePage();
            }
        }
    }
    /**
     * 編集フォームに入力された検索条件を設定し、対象データを編集します。
     */
    showEditForm() {
        if (this.parent != null) {
            const editForm = this.parent.componentMap['editForm'];
            if (editForm != null) {
                for (let i = 0; i < this.fields.length; i++) {
                    const fld = this.fields[i];
                    if (fld != undefined) {
                        const f = editForm.getComponent(fld.id);
                        f.setValue(this.getFieldValue(fld.id));
                    }
                }
                editForm.updateData();
            }
        }
    }
    /**
     * 問合せ結果をエクスポートします。
     */
    async exportData() {
        try {
            if (this.validate()) {
                try {
                    const sortOrder = this.getSortOrder();
                    logger.log('sortOrder=' + sortOrder);
                    this.setHiddenField('sortOrder', sortOrder);
                    const result = await this.submit('exportData');
                    if (this.parent != null) {
                        const dataforms = this.parent;
                        dataforms.resetErrorStatus();
                        if (result != null) {
                            const r = result;
                            if (r.status == JsonResponse.INVALID) {
                                dataforms.setErrorInfo(this.getValidationResult(r), this);
                            }
                        }
                    }
                }
                finally {
                    logger.log('remove sortOrder');
                    this.get('sortOrder').remove();
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * QueryResultFormのソート順を取得します。
     */
    getSortOrder() {
        let ret = null;
        const qrf = currentPage.getComponent('queryResultForm');
        if (qrf != null) {
            const list = qrf.getComponent('queryResult');
            if (list != null) {
                ret = list.sortOrder;
            }
        }
        logger.log('sort order=' + ret);
        return ret;
    }
}
