/**
 * @fileOverview {@link QueryResultForm}クラスを記述したファイルです。
 */
import { MessagesUtil } from '../util/MessagesUtil.js';
import { JsonResponse } from '../response/JsonResponse.js';
import { Form } from './Form.js';
/**
 * @class QueryResultForm
 *
 * 問い合わせ結果フォームクラス。
 *  * <pre>
 * 問い合わせ結果を表示するフォームです。
 * </pre>
 * @extends Form
 */
export class QueryResultForm extends Form {
    queryResult = null;
    condition = '';
    selectedQueryString = '';
    /**
     * HTMLエレメントへの対応付けを行います。
     * <pre>
     * 以下のコンポーネントが存在した場合、イベント処理を登録します。
     * #linesPerPage ... 1ページの行数指定。
     * #pageNo ... ページ番号指定。
     * #topPageButton ... 先頭ページボタン。
     * #bottomPageButton ... 末尾ページボタン。
     * #prevPageButton ... 前ページボタン。
     * #nextPageButton ... 次ページボタン。
     * </pre>
     */
    attach() {
        super.attach();
        this.queryResult = null;
        this.get('linesPerPage').on("change", () => {
            this.get('pageNo').val(0);
            void this.changePage();
        });
        this.get('pageNo').on("change", () => {
            void this.changePage();
        });
        this.get('topPageButton').on("click", () => {
            this.topPage();
            return false;
        });
        this.get('bottomPageButton').on("click", () => {
            this.bottomPage();
            return false;
        });
        this.get('prevPageButton').on("click", () => {
            this.prevPage();
            return false;
        });
        this.get('nextPageButton').on("click", () => {
            this.nextPage();
            return false;
        });
        this.controlPager();
    }
    /**
     * 先頭ページに遷移します。
     */
    topPage() {
        this.get('pageNo').val(0);
        void this.changePage();
    }
    /**
     * 末尾ページに遷移します。
     */
    bottomPage() {
        const v = this.find('#pageNo>option:last').val();
        if (typeof v === "string") {
            const pno = v;
            this.get('pageNo').val(pno);
            void this.changePage();
        }
    }
    /**
     * 前ページに遷移します。
     */
    prevPage() {
        const v = parseInt(String(this.get('pageNo').val()), 10);
        let idx = v - 1;
        if (idx < 0) {
            idx = 0;
        }
        this.get('pageNo').val(idx);
        void this.changePage();
    }
    /**
     * 次ページに遷移します。
     */
    nextPage() {
        const max = parseInt(String(this.find('#pageNo>option:last').val()), 10);
        const v = parseInt(String(this.get('pageNo').val()), 10);
        let idx = v + 1;
        if (idx > max) {
            idx = max;
        }
        this.get('pageNo').val(idx);
        void this.changePage();
    }
    /**
     * ページの更新を行います。
     */
    async changePage() {
        try {
            const lpp = this.get('linesPerPage');
            let lines = '';
            if (lpp.prop('disabled')) {
                // 1ページの行数がdisabledの場合無理やり取得する。
                this.get('linesPerPage').find('option').each((_, el) => {
                    if ($(el).attr('selected') == 'selected') {
                        lines = '&linesPerPage=' + $(el).val();
                    }
                });
            }
            const rt = this.getComponent('queryResult');
            logger.log('sortOrder=' + rt.sortOrder);
            const param = this.condition + lines + '&' + this.get().serialize() + '&sortOrder=' + rt.sortOrder;
            logger.log('param=' + param);
            const method = this.getWebMethod('changePage');
            const result = await method.execute(param);
            const dataforms = this.parent;
            if (dataforms != null) {
                dataforms.resetErrorStatus();
                if (result.status == JsonResponse.SUCCESS) {
                    this.setQueryResult(result.result);
                }
                else {
                    dataforms.setErrorInfo(this.getValidationResult(result), this);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * 選択データを更新します。
     */
    updateData() {
        //		const queryResultForm = this;
        const editForm = this.parent.getComponent('editForm');
        if (editForm != null) {
            editForm.updateData();
        } /*else {
            if (queryResultForm.parent instanceof Dialog) {
                const dlg = queryResultForm.parent as Dialog;
                dlg.close();
            }
        }*/
    }
    /**
     * 選択データをコピーした新規データを登録します。
     */
    referData() {
        const editForm = this.parent.getComponent('editForm');
        if (editForm != null) {
            editForm.referData();
        }
    }
    /**
     * 選択データの表示します。
     */
    viewData() {
        const editForm = this.parent.getComponent('editForm');
        if (editForm != null) {
            editForm.viewData();
        }
    }
    /**
     * 選択データの削除を行います。
     */
    async deleteData() {
        try {
            const systemName = MessagesUtil.getMessage('message.systemname');
            const msg = MessagesUtil.getMessage('message.deleteconfirm');
            if (await currentPage.confirm(systemName, msg)) {
                logger.log('selectedQueryString=' + this.selectedQueryString);
                const method = this.getWebMethod('delete');
                const result = await method.execute(this.selectedQueryString);
                const dataforms = this.parent;
                if (dataforms != null) {
                    dataforms.resetErrorStatus();
                    if (result.status == JsonResponse.SUCCESS) {
                        void this.changePage();
                    }
                    else {
                        dataforms.setErrorInfo(this.getValidationResult(result), this);
                    }
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * ページ関連情報を設定します。
     * @param queryResult 問い合わせ結果。
     */
    setPagerInfo(queryResult) {
        const hitCount = queryResult.hitCount;
        const linesPerPage = queryResult.linesPerPage;
        const pageSelector = this.find("select[id='pageNo']");
        if (pageSelector.length) {
            let max = Math.floor(hitCount / linesPerPage);
            if (hitCount % linesPerPage != 0) {
                max++;
            }
            pageSelector.empty();
            for (let i = 0; i < max; i++) {
                pageSelector.append('<option value="' + i + '">' + (i + 1) + '</option>');
            }
        }
    }
    /**
     * ページ関連情報を制御します。
     */
    controlPager() {
        if (this.find('#queryResult>tbody>tr').length == 0) {
            this.get('linesPerPage').prop('disabled', true);
            this.get('topPageButton').prop('disabled', true);
            this.get('prevPageButton').prop('disabled', true);
            this.get('pageNo').prop('disabled', true);
            this.get('nextPageButton').prop('disabled', true);
            this.get('bottomPageButton').prop('disabled', true);
        }
        else {
            this.get('linesPerPage').prop('disabled', false);
            this.get('topPageButton').prop('disabled', false);
            this.get('prevPageButton').prop('disabled', false);
            this.get('pageNo').prop('disabled', false);
            this.get('nextPageButton').prop('disabled', false);
            this.get('bottomPageButton').prop('disabled', false);
            const minPage = 0;
            const maxPage = parseInt(String(this.find('#pageNo>option:last').val()), 10);
            const pageNo = parseInt(String(this.get('pageNo').val()), 10);
            if (pageNo == minPage) {
                this.get('topPageButton').prop('disabled', true);
                this.get('prevPageButton').prop('disabled', true);
            }
            if (pageNo == maxPage) {
                this.get('nextPageButton').prop('disabled', true);
                this.get('bottomPageButton').prop('disabled', true);
            }
        }
    }
    /**
     * 選択インデックス。
     */
    #selectedIndex = null;
    get selectedIndex() {
        return this, this.#selectedIndex;
    }
    /**
     * 選択されたデータ。
     */
    #selectedData = null;
    get selectedData() {
        return this.#selectedData;
    }
    /**
     * 各種操作をするためのキーを設定します。
     * <pre>
     * 更新等のイベント処理時に更新対象のキー情報を適切に設定する処理です。
     * </pre>
     * @param comp イベントの発生したコンポーネント。
     * @return 基本的にtrueを返す。
     */
    setSelectedKey(comp) {
        // クリックされたボタンと同一行にあるキー項目の値を取得する.
        this.selectedQueryString = '';
        const tbl = this.getComponent('queryResult');
        const ridx = tbl.getRowIndex(comp);
        this.#selectedIndex = ridx;
        this.#selectedData = this.queryResult.queryResult[ridx] ?? null;
        for (let i = 0; i < this.pkFieldList.length; i++) {
            const id = this.pkFieldList[i];
            if (id != undefined) {
                const rec = this.queryResult.queryResult[ridx];
                if (rec !== undefined) {
                    const v = rec[id];
                    // 処理対象を指定するキーフィールドに値を設定する.
                    if (this.selectedQueryString.length > 0) {
                        this.selectedQueryString += '&';
                    }
                    this.selectedQueryString += id + '=' + v;
                    const editForm = this.parent.getComponent('editForm');
                    if (editForm != null) {
                        editForm.setFieldValue(id, v);
                    }
                }
            }
        }
        logger.log('pkFieldList=', this.pkFieldList);
        logger.log('selectedQueryString=' + this.selectedQueryString);
        return true;
    }
    /**
     * 選択データを設定します。
     * @param comp イベントの発生したコンポーネント。
     *
     */
    /*	setSelectedData(comp: JQuery): void {
            const table = this.getComponent('queryResult') as PageScrollHtmlTable;
            const idx = table.getRowIndex(comp);
            const seldata = (this.queryResult as QueryResultData).queryResult[idx];
            const dlg = this.getParentDataForms() as DataForms;
            if (dlg != null) {
                dlg.data = seldata;
            }
        }
    */
    /**
     * Viewボタン押下時の処理。
     * @param ev イベント情報。
     */
    onViewButton(ev) {
        if (this.setSelectedKey($(ev.currentTarget))) {
            this.viewData();
        }
    }
    /**
     * Updateボタン押下時の処理。
     * @param ev イベント情報。
     */
    onUpdateButton(ev) {
        if (this.setSelectedKey($(ev.currentTarget))) {
            // データ検索ダイアログ用に選択されたデータを設定する。
            //			this.setSelectedData($(ev.currentTarget));
            this.updateData();
        }
    }
    /**
     * 参照登録ボタン押下時の処理。
     * @param ev イベント情報。
     */
    onReferButton(ev) {
        if (this.setSelectedKey($(ev.currentTarget))) {
            this.referData();
        }
    }
    /**
     * 削除ボタン押下時の処理。
     * @param ev イベント情報。
     */
    onDeleteButton(ev) {
        if (this.setSelectedKey($(ev.currentTarget))) {
            void this.deleteData();
        }
    }
    /**
     * 問合せ結果にデフォルトイベント処理を設定します。
     */
    setQueryResultEventHandler() {
        this.find("[id$='\\.viewButton']").on("click", (ev) => {
            this.onViewButton(ev);
        });
        this.find("[id$='\\.updateButton']").on("click", (ev) => {
            this.onUpdateButton(ev);
        });
        this.find("[id$='\\.referButton']").on("click", (ev) => {
            this.onReferButton(ev);
        });
        this.find("[id$='\\.deleteButton']").on("click", (ev) => {
            this.onDeleteButton(ev);
        });
        const editForm = this.parent.getComponent('editForm');
        if (editForm == null) {
            this.find('.deleteColumn').hide();
        }
    }
    /**
     * 問い合わせ結果を表示します。
     * <pre>
     * 各結果行に以下のボタンが存在した場合、それぞれのイベント処理を登録します。
     * [id$='\.viewButton'] ... 表示ボタン。
     * [id$='\.updateButton'] ... 更新ボタン。
     * [id$='\.referButton'] ... 参照登録ボタン。
     * [id$='\.deleteButton'] ... 削除ボタン。
     *
     * </pre>
     * @param queryResult 問い合わせ結果。
     */
    setQueryResult(queryResult) {
        // データの設定に時間がかかる場合があるのでlockする。
        currentPage.lock();
        setTimeout(() => {
            this.queryResult = queryResult;
            this.setPagerInfo(queryResult);
            this.setFormData(queryResult);
            // 各リンクのイベント処理を登録.
            this.controlPager();
            // テーブルのイベント処理を追加する。
            this.setQueryResultEventHandler();
            currentPage.unlock();
        }, 10);
    }
}
