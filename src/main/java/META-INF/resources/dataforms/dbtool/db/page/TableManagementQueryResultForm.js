/**
 *
 * @fileOverview TableManagementQueryResultFormクラスを記述したファイルです。
 */
'use strict';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
/**
 * @class TableManagementQueryResultForm
 * テーブル問い合わせ結果フォーム。
 * <pre>
 * テーブル管理の問い合わせ結果を表示するフォームです。
 * </pre>
 * @extends QueryResultForm
 */
export class TableManagementQueryResultForm extends QueryResultForm {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        const systemName = MessagesUtil.getMessage('message.systemname');
        this.get('selectAllButton').on('click', () => {
            $("[name='checkedClass']").each((_, ck) => {
                $(ck).prop('checked', true);
            });
            this.controlButton();
        });
        this.get('selectNothingButton').on('click', () => {
            for (let i = 0;; i++) {
                const id = `queryResult[${i}].statusVal`;
                const st = this.get(id);
                if (st.length === 0) {
                    break;
                }
                if (st.val() === '0') {
                    const cbid = `queryResult[${i}].checkedClass`;
                    this.get(cbid).prop('checked', true);
                }
            }
            this.controlButton();
        });
        this.get('selectDiffButton').on('click', () => {
            for (let i = 0;; i++) {
                const id = `queryResult[${i}].differenceVal`;
                const st = this.get(id);
                if (st.length === 0) {
                    break;
                }
                if (st.val() === '1') {
                    const cbid = `queryResult[${i}].checkedClass`;
                    this.get(cbid).prop('checked', true);
                }
            }
            this.controlButton();
        });
        this.get('unselectAllButton').on('click', () => {
            $("[name='checkedClass']").each((_, ck) => {
                $(ck).prop('checked', false);
            });
            this.controlButton();
        });
        this.get('initTableButton').on('click', async () => {
            if (await currentPage.confirm(systemName, MessagesUtil.getMessage('message.initTableConfirm'))) {
                try {
                    const result = await this.submit('initTable');
                    this.updateTableInfoList(result);
                }
                catch (e) {
                    currentPage.reportError(e);
                }
            }
        });
        this.get('updateTableButton').on('click', async () => {
            if (await currentPage.confirm(systemName, MessagesUtil.getMessage('message.updateTableConfirm'))) {
                try {
                    const result = await this.submit('updateTable');
                    this.updateTableInfoList(result);
                }
                catch (e) {
                    currentPage.reportError(e);
                }
            }
        });
        this.get('dropTableButton').on('click', async () => {
            if (await currentPage.confirm(systemName, MessagesUtil.getMessage('message.dropTableConfirm'))) {
                try {
                    const result = await this.submit('dropTable');
                    this.updateTableInfoList(result);
                }
                catch (e) {
                    currentPage.reportError(e);
                }
            }
        });
        this.get('exportAsInitialDataButton').on('click', async () => {
            if (await currentPage.confirm(systemName, MessagesUtil.getMessage('message.exportAsInitialDataConfirm'))) {
                try {
                    const result = await this.submit('exportTableAsInitialData');
                    if (result.status === JsonResponse.SUCCESS) {
                        const path = result.result;
                        currentPage.alert(systemName, MessagesUtil.getMessage('message.exportInitialDataResult', path));
                    }
                }
                catch (e) {
                    currentPage.reportError(e);
                }
            }
        });
        this.get('exportTableButton').on('click', async () => {
            if (await currentPage.confirm(systemName, MessagesUtil.getMessage('message.dexportTableConfirm'))) {
                try {
                    const result = await this.submit('exportTable');
                    if (result.status === JsonResponse.SUCCESS) {
                        const path = result.result;
                        currentPage.alert(systemName, MessagesUtil.getMessage('message.exportInitialDataResult', path));
                    }
                }
                catch (e) {
                    currentPage.reportError(e);
                }
            }
        });
        this.get('importTableButton').on('click', () => {
            const dlg = currentPage.getComponent('importDataDialog');
            dlg.showModal();
        });
        this.get('dropBackupTableButton').on('click', () => {
            void this.dropBackupTables();
        });
        this.controlButton();
    }
    /**
     * 複数のバックアップテーブルを削除します。
     */
    async dropBackupTables() {
        const msg = MessagesUtil.getMessage('message.dropBackupConfirm');
        const ck = await currentPage.confirm(null, msg);
        if (ck) {
            logger.log('this.formData=', this.formData);
            const list = this.getCheckedBackupTable();
            let ret = false;
            if (list.length > 0) {
                const m = this.getWebMethod('dropBackupTables');
                const p = {};
                p.list = list;
                const r = await m.execute(p);
                if (r.status === JsonResponse.SUCCESS) {
                    ret = true;
                }
            }
            if (ret) {
                this.changePage();
            }
        }
    }
    /**
     * バックアップテーブルがありチェックされているテーブルの一覧を取得します。。
     * @return バックアップテーブルがありチェックされているテーブルの一覧。
     */
    getCheckedBackupTable() {
        const list = [];
        this.find("[name='checkedClass']").each((i, el) => {
            if ($(el).prop('checked')) {
                if (this.find('#' + this.selectorEscape(`queryResult[${i}].dropButton`)).is(':visible')) {
                    list.push($(el).val());
                }
            }
        });
        return list;
    }
    /**
     * ボタンのenable/disable制御を行います。
     */
    controlButton() {
        const tr = this.find('#queryResult>tbody>tr');
        if (tr.length > 0) {
            this.get('selectAllButton').prop('disabled', false);
            this.get('selectNothingButton').prop('disabled', false);
            this.get('selectDiffButton').prop('disabled', false);
            this.get('unselectAllButton').prop('disabled', false);
        }
        else {
            this.get('selectAllButton').prop('disabled', true);
            this.get('selectNothingButton').prop('disabled', true);
            this.get('selectDiffButton').prop('disabled', true);
            this.get('unselectAllButton').prop('disabled', true);
        }
        const ckcb = this.find("[name='checkedClass']:checked");
        if (ckcb.length > 0) {
            this.get('updateTableButton').prop('disabled', false);
            this.get('initTableButton').prop('disabled', false);
            this.get('dropTableButton').prop('disabled', false);
            this.get('exportAsInitialDataButton').prop('disabled', false);
            this.get('exportTableButton').prop('disabled', false);
            this.get('importTableButton').prop('disabled', false);
        }
        else {
            this.get('updateTableButton').prop('disabled', true);
            this.get('initTableButton').prop('disabled', true);
            this.get('dropTableButton').prop('disabled', true);
            this.get('exportAsInitialDataButton').prop('disabled', true);
            this.get('exportTableButton').prop('disabled', true);
            this.get('importTableButton').prop('disabled', true);
        }
        const list = this.getCheckedBackupTable();
        logger.log('list = ', list);
        if (list.length > 0) {
            this.get('dropBackupTableButton').prop('disabled', false);
        }
        else {
            this.get('dropBackupTableButton').prop('disabled', true);
        }
    }
    /**
     * 結果テーブルへイベントハンドラを設定します。
     * @param queryResult 検索結果。
     */
    setTableEventHandler() {
        const tbl = this.getComponent("queryResult");
        const queryResult = tbl.getTableData();
        if (queryResult != null) {
            for (let i = 0; i < queryResult.length; i++) {
                const id = `queryResult[${i}].className`;
                this.get(id).on('click', async (ev) => {
                    try {
                        const clsname = $(ev.currentTarget).html();
                        const qs = 'className=' + clsname;
                        const method = this.getWebMethod('getTableInfo');
                        const sqllist = await method.execute(qs);
                        if (sqllist.status === JsonResponse.SUCCESS) {
                            this.showTableInfo(sqllist.result);
                        }
                    }
                    catch (e) {
                        currentPage.reportError(e);
                    }
                });
            }
            this.find("[name='checkedClass']").each((_, ck) => {
                $(ck).on('click', () => {
                    this.controlButton();
                });
            });
            for (let i = 0; i < queryResult.length; i++) {
                const qr = queryResult[i];
                if (qr !== undefined) {
                    logger.log('statusVal=' + qr.statusVal + ',differenceVal=' + qr.differenceVal);
                    if (qr.differenceVal === '1') {
                        this.find(`#queryResult tbody tr:eq(${i})`).addClass('warnTr');
                    }
                    else {
                        this.find(`#queryResult tbody tr:eq(${i})`).removeClass('warnTr');
                    }
                    if (qr.statusVal === '0') {
                        this.find(`#queryResult tbody tr:eq(${i})`).addClass('errorTr');
                    }
                    else {
                        this.find(`#queryResult tbody tr:eq(${i})`).removeClass('errorTr');
                    }
                }
            }
            this.find("[id$='\\.tableName']").on('click', (ev) => {
                this.showQueryForm($(ev.currentTarget));
            });
            const tbl = this.getComponent('queryResult');
            for (let i = 0; i < queryResult.length; i++) {
                const qr = queryResult[i];
                if (qr !== undefined) {
                    const bkfld = tbl.getRowField(i, 'backupTable');
                    const flg = qr.backupTable;
                    if (flg === '1') {
                        bkfld.get().next().show();
                    }
                    else {
                        bkfld.get().next().hide();
                    }
                    const dropButton = bkfld.get().next().find('.dropButton');
                    dropButton.data('table', qr.className);
                    dropButton.on('click', (ev) => {
                        void this.dropBackupTable(ev);
                    });
                }
            }
        }
        this.controlButton();
    }
    /**
     * 問い合わせフォームを表示します。
     */
    showQueryForm(lnk) {
        const table = lnk.text();
        logger.log('tableName=' + table);
        const url = currentPage.contextPath + '/dataforms/dbtool/query/page/QueryExecutorPage.html?t=' + table;
        window.open(url, '_blank');
    }
    /**
     * 問い合わせの結果を設定します。
     * <pre>
     * 問い合わせ結果をHTMLテーブルに設定されたソート順に従ってソートしてから設定します。
     * </pre>
     * @param result 問い合わせ結果。
     */
    setQueryResult(result) {
        const tbl = this.getComponent('queryResult');
        result.queryResult = tbl.sort(result.queryResult);
        super.setQueryResult(result);
    }
    /**
     * 問い合わせ結果を表示します。
     * @param result 問い合わせ結果。
     */
    setFormData(result) {
        super.setFormData(result);
        //		const queryResult = result.queryResult;
        this.setTableEventHandler();
    }
    /**
     * バックアップテーブルを削除します。
     * @param ev イベント情報。
     */
    async dropBackupTable(ev) {
        try {
            const msg = MessagesUtil.getMessage('message.dropBackupConfirm');
            const ck = await currentPage.confirm(null, msg);
            if (ck) {
                const table = $(ev.target).data('table');
                const m = this.getWebMethod('dropBackupTable');
                const r = await m.execute('table=' + table);
                if (r.status === JsonResponse.SUCCESS) {
                    currentPage.alert(null, r.result);
                    this.changePage();
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
    /**
     * テーブル情報ダイアログを表示します。
     * @param result テーブル情報。
     *
     */
    showTableInfo(result) {
        const dlg = this.parent.getComponent('tableInfoDialog');
        const form = dlg.getComponent('tableInfoForm');
        form.setFormData(result);
        dlg.showModal();
    }
    /**
     * 検索結果リストのテーブル情報を更新します。
     * @param result テーブル情報。
     */
    updateTableInfo(result) {
        for (let i = 0;; i++) {
            const id = `queryResult[${i}].className`;
            const clsname = this.get(id);
            if (clsname.length > 0) {
                if (clsname.html() === result.className) {
                    result.rowNo = i + 1;
                    const rt = this.getComponent('queryResult');
                    logger.log('result=', result);
                    rt.updateRowData(i, result);
                    if (result.backupTable === '1') {
                        this.find('span.backupButtons').eq(i).show();
                    }
                    else {
                        this.find('span.backupButtons').eq(i).hide();
                    }
                    if (result.differenceVal === '1') {
                        this.find(`#queryResult tbody tr:eq(${i})`).addClass('warnTr');
                    }
                    else {
                        this.find(`#queryResult tbody tr:eq(${i})`).removeClass('warnTr');
                    }
                    if (result.statusVal === '0') {
                        this.find(`#queryResult tbody tr:eq(${i})`).addClass('errorTr');
                    }
                    else {
                        this.find(`#queryResult tbody tr:eq(${i})`).removeClass('errorTr');
                    }
                }
            }
            else {
                break;
            }
        }
    }
    /**
     * 検索結果リストのテーブル情報を更新します。
     * @param result テーブル情報の配列。
     */
    updateTableInfoList(result) {
        if (result.status === JsonResponse.SUCCESS) {
            const tlist = result.result;
            for (let i = 0; i < tlist.length; i++) {
                this.updateTableInfo(tlist[i]);
            }
        }
        this.controlButton();
    }
    /**
     * Importを実行します。
     * @param path インポートデータのパス。
     */
    async importTableData(path) {
        logger.log('import=' + path);
        try {
            $(this.convertSelector('#datapath')).val(path);
            const result = await this.submit('importTable');
            this.updateTableInfoList(result);
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
