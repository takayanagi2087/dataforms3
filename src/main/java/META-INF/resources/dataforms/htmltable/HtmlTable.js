/**
 * @fileOverview {@link HtmlTable}クラスを記述したファイルです。
 */
'use strict';
import { WebComponent } from '../controller/WebComponent.js';
import { Field } from '../field/base/Field.js';
import { MessagesUtil } from '../util/MessagesUtil.js';
/**
 * @class HtmlTable
 * HTMLテーブルクラス。
 * このクラスに対応するHTMLの記述は以下のようになります。
 * 以下の例はid="queryResult"の場合です。
 *	&lt;table id=&quot;queryResult&quot;&gt;
 *		&lt;thead&gt;
 *			&lt;tr&gt;
 *				&lt;th&gt;No.&lt;/th&gt;
 *				&lt;th&gt;&#12525;&#12464;&#12452;&#12531;ID&lt;/th&gt;
 *				&lt;th&gt;&#27663;&#21517;&lt;/th&gt;
 *				&lt;th&gt;&#12518;&#12540;&#12470;&#12524;&#12505;&#12523;&lt;/th&gt;
 *				&lt;th class=&quot;deleteColumn&quot;&gt;&#21066;&#38500;&lt;/th&gt;
 *			&lt;/tr&gt;
 *		&lt;/thead&gt;
 *		&lt;tbody&gt;
 *			&lt;tr&gt;
 *				&lt;td style=&quot;text-align:right;&quot;&gt;
 *					&lt;span id=&quot;queryResult[0].rowNo&quot; &gt;&lt;/span&gt;
 *					&lt;input type=&quot;hidden&quot; id=&quot;queryResult[0].userId&quot;&gt;
 *				&lt;/td&gt;
 *				&lt;td&gt;
 *					&lt;a id=&quot;queryResult[0].updateButton&quot; href=&quot;javascript:void(0);&quot;&gt;&lt;span id=&quot;queryResult[0].loginId&quot;&gt;&lt;/span&gt;&lt;/a&gt;
 *				&lt;/td&gt;
 *				&lt;td&gt;&lt;span id=&quot;queryResult[0].userName&quot;&gt;&lt;/span&gt;&lt;/td&gt;
 *				&lt;td&gt;&lt;span id=&quot;queryResult[0].userLevelName&quot;&gt;&lt;/span&gt;&lt;/td&gt;
 *				&lt;td class=&quot;deleteColumn&quot;&gt;
 *					&lt;input type=&quot;button&quot; id=&quot;queryResult[0].deleteButton&quot; value=&quot;&#21066;&#38500;&quot;&gt;
 *				&lt;/td&gt;
 *			&lt;/tr&gt;
 *		&lt;/tbody&gt;
 *	&lt;/table&gt;
 * @extends WebComponent
 * @prop fields fieldListのクラス情報を元に作成した、Fieldクラスのインスタンスです。
 *
 */
export class HtmlTable extends WebComponent {
    fields;
    trLine;
    tableData;
    columnWidthList;
    tableWidth;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.fields = [];
        this.trLine = '';
        this.tableData = null;
        this.columnWidthList = [];
        this.tableWidth = 0;
    }
    /**
     * HtmlTableから派生したクラスかどうかを判定します。
     * @return HtmlTableから派生したクラスの場合true。
     */
    isHtmlTable() {
        return true;
    }
    /**
     * HTMLテーブルを初期化します。
     *
     */
    init() {
        super.init();
        void this.initField(this.fieldList);
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        // table配下のフィールドは行の追加時にattachを呼び出すので、ここではsuper.attach()は呼び出さない。
        super.setRealId();
        logger.log('fixedColumns=' + this.fixedColumns);
        logger.log('fixedWidth=' + this.fixedWidth);
        if (this.fixedColumns >= 0 || this.fixedWidth != null) {
            if (this.fixedWidth != null) {
                // Windowサイズ変更に伴う固定カラムの設定変更。
                $(window).on('resize', () => {
                    this.calcFixedColumns(this.columnWidthList, this.tableWidth);
                    if (this.fixedColumns > 0) {
                        this.setFixedColumn(this.fixedColumns, this.columnWidthList);
                    }
                });
            }
            this.setFixedColumnStyle();
        }
        this.setSortMark();
        this.setColumnSortEvent();
        const tbl = this.get();
        this.trLine = tbl.find('tbody>tr:first').html() ?? '';
        this.clear();
        this.get().on('wheel', (ev) => {
            this.onWheel(ev);
        });
    }
    /**
     * Wheelイベント処理。
     * カラム固定を使用した場合、マウスホイールでのスクロールで
     * テーブルが崩れる現象が発生することがある。
     * このイベント処理は何もしないが、この処理を入れることで
     * テーブルが崩れることが防止できた。
     * @param ev イベント情報。
     */
    onWheel(ev) {
        // logger.log("onWheeel");
        void ev;
    }
    /**
     * 所有コンポーネントのインスタンスを取得します。
     * テーブル中のフィールドのインスタンスは行情報を持たないものをthis.fieldsに保持しています。
     * 指定されたidが"tableid[0].fieldid"の形式で行情報が指定されていた場合、this.fields中の対応フィールドのコピーを作成し、
     * そのインスタンスのidを"tableid[0].fieldid"に設定したものを返します。
     * 指定されたidが"fieldid"の形式で行情報が指定されてない場合、this.fields中の対応フィールドを返します。
     * @param id 所有オブジェクトのID。
     * @returns 所有オブジェクトのインスタンス。
     */
    getComponent(id) {
        const tblid = this.getHtmlTableId(id);
        if (tblid != null) {
            const colid = this.getHtmlTableColumnId(id);
            const tbl = this;
            for (let i = 0; i < tbl.fields.length; i++) {
                if (tbl.fields[i].id === colid) {
                    const tblfield = new tbl.fields[i].constructor();
                    Object.assign(tblfield, tbl.fields[i]);
                    tblfield.id = id;
                    return tblfield;
                }
            }
            return null;
        }
        else {
            return this.componentMap[id] ?? null;
        }
    }
    /**
     * テーブル中のフィールドに対応したラベルを取得します。
     * @param field フィールド。
     * @returns ラベルのエレメント.
     */
    getLabelElement(field) {
        let label = null;
        const tblid = this.id;
        //		let tag = this.parent.find('#' + this.selectorEscape(field.labelId));
        let fid = field.id;
        if (this.isHtmlTableElementId(fid)) {
            fid = this.getHtmlTableColumnId(fid);
        }
        const theadTr = this.parent.find('#' + tblid).find('thead tr:last');
        let tbodyTr = this.parent.find('#' + tblid).find('tbody tr:first');
        if (tbodyTr.length === 0) {
            tbodyTr = $('<tr>' + this.trLine + '</tr>');
        }
        const tdlist = tbodyTr.children();
        let idx = -1;
        for (let i = 0; i < tdlist.length; i++) {
            const td = tdlist[i];
            if (td !== undefined) {
                const comp = $(td).find(this.convertSelector("[id$='" + field.id + "']"));
                if (comp.length > 0) {
                    idx = i;
                    break;
                }
            }
        }
        if (idx >= 0) {
            const thlist = theadTr.find('th');
            let hidx = idx;
            for (let i = 0; i < idx && i < thlist.length; i++) {
                const colspan = thlist.eq(i).attr('colspan');
                if (colspan != null) {
                    const cs = parseInt(colspan, 10);
                    hidx -= (cs - 1);
                }
            }
            label = $(theadTr.children()[hidx]);
        }
        return label;
    }
    /**
     * フィールドに対応したラベル文字列を取得します。
     * @param  field フィールド。
     * @returns ラベル文字列。
     */
    getLabel(field) {
        const el = this.getLabelElement(field);
        if (el != null) {
            return el.html() ?? null;
        }
        else {
            return null;
        }
    }
    /**
     * フィールドの初期化を行います。
     *
     * @param fieldList フィールドリスト。
     *
     */
    initField(fieldList) {
        logger.log('fieldList=', fieldList);
        for (let i = 0; i < fieldList.length; i++) {
            const f = fieldList[i];
            const field = this.newInstance(f);
            this.fields[i] = field;
        }
    }
    /**
     * カラムソートイベントを設定します。
     */
    setColumnSortEvent() {
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            field.label = this.getLabel(field);
            if (field.sortable) {
                const el = this.getLabelElement(field);
                if (el != null) {
                    el.on('click', (ev) => {
                        this.sortTable($(ev.currentTarget));
                    });
                }
            }
        }
    }
    /**
     * テーブルの各カラム幅を設定します。
     * @param tag "thead"または"tfoot"。
     * @param warray カラム幅の配列。
     * @param warrayAll カラム幅の配列(padding, borderを含めた幅)。
     */
    setColumnWidth(tag, warray, warrayAll) {
        this.find(tag + ' tr').each((_, el) => {
            let i = 0;
            $(el).children().each((_, col) => {
                const colspan = $(col).attr('colspan');
                if (colspan === undefined) {
                    $(col).width(warray[i++] ?? 100);
                }
                else {
                    let w = 0;
                    const cnt = parseInt(colspan, 10);
                    for (let c = 0; c < cnt; c++) {
                        if (c < (cnt - 1)) {
                            w += warrayAll[i++] ?? 100;
                        }
                        else {
                            w += warray[i++] ?? 100;
                        }
                    }
                    $(col).width(w);
                }
            });
        });
    }
    /**
     * ヘッダのカラム幅を設定します。
     * @param warray カラム幅の配列。
     * @param  warrayAll カラム幅の配列(padding, borderを含めた幅)。
     */
    setHeaderColumnWidth(warray, warrayAll) {
        this.setColumnWidth('thead', warray, warrayAll);
    }
    /**
     * フッタのカラム幅を設定します。
     * @param warray カラム幅の配列。
     * @param warrayAll カラム幅の配列(padding, borderを含めた幅)。
     */
    setFooterColumnWidth(warray, warrayAll) {
        this.setColumnWidth('tfoot', warray, warrayAll);
    }
    /**
     * thead,tfoot用の固定カラム設定。
     * @param tr 設定するtrのjQueryオブジェクト。
     * @param cols 固定カラム数。
     * @param warray カラム幅の配列。
     */
    lockColumn(tr, cols, warray) {
        let idx = 0;
        let pos = 0;
        tr.children().each((_, el) => {
            if (idx < cols) {
                $(el).addClass('fixedColumn');
                $(el).css('left', pos + 'px');
                let colspan = Number($(el).prop('colspan'));
                logger.log('colspan=' + colspan);
                if (!Number.isFinite(colspan) || colspan <= 0) {
                    colspan = 1;
                }
                for (let i = 0; i < colspan; i++) {
                    pos += (warray[idx++] ?? 100);
                }
                $(el).css('z-index', '3');
            }
        });
    }
    /**
     * thead用の固定カラム設定。
     * @param tr 設定するtrのjQueryオブジェクト。
     * @param cols 固定カラム数。
     * @param warray カラム幅の配列。
     */
    setTheadFixedColumn(tr, cols, warray) {
        this.lockColumn(tr, cols, warray);
    }
    /**
     * tbody用の固定カラム設定。
     * @param tr 設定するtrのjQueryオブジェクト。
     * @param cols 固定カラム数。
     * @param warray カラム幅の配列。
     */
    setTbodyFixedColumn(tr, cols, warray) {
        let idx = 0;
        let pos = 0;
        tr.children().each((_, el) => {
            if (idx < cols) {
                $(el).addClass('fixedColumn');
                $(el).css('left', pos + 'px');
                pos += (warray[idx++] ?? 100);
                $(el).css('z-index', '1');
            }
        });
    }
    /**
     * tfoot用の固定カラム設定。
     * @param tr 設定するtrのjQueryオブジェクト。
     * @param cols 固定カラム数。
     * @param warray カラム幅の配列。
     */
    setTfootFixedColumn(tr, cols, warray) {
        this.lockColumn(tr, cols, warray);
    }
    /**
     * 固定カラムを設定する。
     * @param col 固定カラム数。
     * @param warray カラム幅の配列。
     */
    setFixedColumn(cols, warray) {
        // 固定カラム系の設定を削除。
        this.find('th').removeClass('fixedColumn');
        this.find('th').css('left', '');
        this.find('th').css('z-index', '');
        this.find('td').removeClass('fixedColumn');
        this.find('td').css('left', '');
        this.find('td').css('z-index', '');
        const thisTable = this;
        this.find('thead tr').each((_, el) => {
            thisTable.setTheadFixedColumn($(el), cols, warray);
        });
        this.find('tbody tr').each((_, el) => {
            thisTable.setTbodyFixedColumn($(el), cols, warray);
        });
        this.find('tfoot tr').each((_, el) => {
            thisTable.setTfootFixedColumn($(el), cols, warray);
        });
    }
    /**
     * 指定されたカラムの幅を取得します。
     * @param col カラムのjQueryオブジェクト。
     */
    getColumnWidth(col) {
        return col.outerWidth(true) ?? 0;
    }
    /**
     * 固定カラム幅に対応したカラム数を計算します。
     */
    calcFixedColumns(warrayAll, tbodyWidth) {
        void tbodyWidth;
        const form = this.getParentForm();
        const tw = form.get().width() ?? 0;
        logger.log('tw=' + tw);
        const fw = tw * this.fixedWidth / 100.0;
        let cols = 0;
        let w = 0;
        for (let i = 0; i < warrayAll.length; i++) {
            w += (warrayAll[i] ?? 100);
            if (w > fw) {
                break;
            }
            cols++;
        }
        if (cols > warrayAll.length) {
            cols = warrayAll.length;
        }
        logger.log('cols=' + cols);
        this.fixedColumns = cols;
    }
    /**
     * 固定カラム用のスタイル設定を行います。
     */
    setFixedColumnStyle() {
        this.get().closest('div.hScrollDiv').css('overflow-x', 'hidden');
        this.get().addClass('columnFixedTable');
        let wbody = 0;
        const warray = [];
        const warrayAll = [];
        this.find('tbody tr:first').find('td').each((_, el) => {
            if ($(el).css('width') === '0px') {
                $(el).css('width', '100px');
            }
            warray.push(Number($(el).width() ?? 0));
            const fw = this.getColumnWidth($(el));
            warrayAll.push(fw);
            wbody += fw;
        });
        this.find('thead').width(wbody);
        this.find('tbody').width(wbody);
        this.find('tfoot').width(wbody);
        if (this.fixedWidth != null) {
            this.calcFixedColumns(warrayAll, wbody);
        }
        this.setHeaderColumnWidth(warray, warrayAll);
        this.setFooterColumnWidth(warray, warrayAll);
        if (this.fixedColumns > 0) {
            this.setFixedColumn(this.fixedColumns, warrayAll);
        }
        this.tableWidth = wbody;
        this.columnWidthList = warrayAll;
    }
    /**
     * カラムにソートマークを設定する。
     */
    setSortMark() {
        logger.log('setSortMark');
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            if (field.sortable) {
                const el = this.getLabelElement(field);
                if (el == null) {
                    continue;
                }
                logger.log('el.tag=' + el.prop('tagName'));
                const labelspan = MessagesUtil.getMessage('htmltable.sortablelabel');
                let mark = MessagesUtil.getMessage('htmltable.sortable');
                if (field.sortOrder === 'ASC') {
                    mark = MessagesUtil.getMessage('htmltable.sortedasc');
                    el.data('order', 'ASC');
                }
                else if (field.sortOrder === 'DESC') {
                    mark = MessagesUtil.getMessage('htmltable.sorteddesc');
                    el.data('order', 'DESC');
                }
                else {
                    mark = MessagesUtil.getMessage('htmltable.sortable');
                    el.data('order', 'NONE');
                }
                if (el.find('.sortableMark').length === 0) {
                    el.contents().wrap(labelspan).before(mark);
                    el.data('id', field.id);
                }
                else {
                    el.find('.sortableMark').remove();
                    el.find('.sortableLabel').prepend(mark);
                }
            }
        }
    }
    /**
     * ソート状態を変更する。
     * @param col ラベルのエレメント.l
     */
    changeSortMark(col) {
        const colid = col.data('id');
        const order = col.data('order');
        logger.log('column click=' + colid + ',' + order);
        let mark = MessagesUtil.getMessage('htmltable.sortable');
        if (order === 'ASC') {
            mark = MessagesUtil.getMessage('htmltable.sorteddesc');
            col.data('order', 'DESC');
        }
        else if (order === 'DESC') {
            mark = MessagesUtil.getMessage('htmltable.sortable');
            col.data('order', 'NONE');
        }
        else {
            mark = MessagesUtil.getMessage('htmltable.sortedasc');
            col.data('order', 'ASC');
        }
        col.find('.sortableMark').remove();
        col.find('.sortableLabel').prepend(mark);
    }
    /**
     * ソート対象フィールドのリストを取得します。
     * @returns ソート対象フィールドのリスト。
     */
    getSortFieldList() {
        const flist = [];
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            if (field.sortable) {
                const col = this.getLabelElement(field);
                if (col != null) {
                    field.currentSortOrder = col.data('order');
                    logger.log(field.id + ':' + field.currentSortOrder);
                    if (field.currentSortOrder === 'ASC' || field.currentSortOrder === 'DESC') {
                        flist.push(field);
                    }
                }
            }
        }
        return flist;
    }
    /**
     * カラムのソート設定に応じて、リストをソートします。
     *
     * @param list ソートするリスト。
     * @returns ソート結果。
     */
    sort(list) {
        let sflg = false;
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            if (field.sortable) {
                const col = this.getLabelElement(field);
                if (col != null) {
                    field.currentSortOrder = col.data('order');
                    logger.log(field.id + ':' + field.currentSortOrder);
                    if (field.currentSortOrder === 'ASC' || field.currentSortOrder === 'DESC') {
                        sflg = true;
                    }
                }
            }
        }
        let slist = list;
        if (sflg) {
            //			logger.log("sflg=" + sflg);
            slist = list.sort((a, b) => {
                let cmp = 0;
                for (let i = 0; i < this.fields.length; i++) {
                    const field = this.fields[i];
                    if (field.sortable) {
                        if (field.currentSortOrder === 'ASC') {
                            cmp = field.comp(a, b);
                        }
                        else if (field.currentSortOrder === 'DESC') {
                            cmp = field.comp(b, a);
                        }
                    }
                    if (cmp !== 0) {
                        return cmp;
                    }
                }
                return cmp;
            });
        }
        return slist;
    }
    /**
     * カラムの設定に従った、ソートされたリストを取得します。
     * @returns ソートされたリスト。
     */
    getSortedList() {
        const list = (this.tableData ?? []).concat();
        return this.sort(list);
    }
    /**
     * ソートを行います。
     * @param col ソートするカラム。
     */
    sortTable(col) {
        this.changeSortMark(col);
        const slist = this.getSortedList();
        this.setTableData(slist);
    }
    /**
     * テーブルをクリアします。
     */
    clear() {
        // フィールドの解放を行う
        const n = this.find('tbody>tr').length;
        for (let lidx = 0; lidx < n; lidx++) {
            for (let i = 0; i < this.fields.length; i++) {
                const field = this.fields[i];
                if (field !== undefined) {
                    const f = this.getRowField(lidx, field);
                    f.onDestroy();
                }
            }
        }
        const tbl = this.parent.get(this.id);
        tbl.find('tbody').empty();
    }
    /**
     * テーブルのカラムフィールドを所得します。
     * テーブルの各カラムに割り当てられたフィールドクラスのインスタンスを取得します。
     * このフィールドをgetRowFieldに渡すことにより、行を限定したフィールドを取得することができます。
     * @param id フィールドID。
     * @returns テーブルのカラムフィールド。
     */
    getColumnField(id) {
        for (let i = 0; i < this.fields.length; i++) {
            if (this.fields[i].id === id) {
                return this.fields[i] ?? null;
            }
        }
        return null;
    }
    /**
     * 指定行のフィールドを取得します。
     * @param idx 指定行。
     * @param fobj フィールドIDまたはカラムフィールド。
     * @returns フィールド。
     */
    getRowField(idx, fobj) {
        let field = fobj instanceof Field ? fobj : this.getColumnField(fobj);
        if (field == null) {
            throw new Error('Field not found: ' + String(fobj));
        }
        const f = new field.constructor();
        Object.assign(f, field);
        f.id = this.id + '[' + idx + '].' + field.id;
        if (f.realId != null) {
            f.realId = this.realId + '[' + idx + '].' + field.id;
        }
        f.initValidator(f.validatorList);
        return f;
    }
    /**
     * 行を追加します。
     *
     */
    addTr(l) {
        const tb = this.find('tbody');
        const lidx = this.find('tbody>tr').length;
        const line = this.trLine.replace(/\[0\]/g, '[' + lidx + ']');
        if (l == null) {
            tb.append('<tr>' + line + '</tr>');
        }
        else {
            const row = this.find('tbody>tr').get(l);
            if (row != null) {
                $(row).before('<tr>' + line + '</tr>');
            }
        }
        for (let i = 0; i < this.fields.length; i++) {
            const field = this.fields[i];
            if (field !== undefined) {
                const f = this.getRowField(lidx, field);
                f.attach();
            }
        }
        return lidx;
    }
    /**
     * 指定行のデータを設定します。
     * @param idx 行。
     * @param line フォームデータ。
     */
    setRowData(idx, line) {
        for (let i = 0; i < this.fields.length; i++) {
            const orgf = this.fields[i];
            if (orgf != undefined) {
                const f = this.getRowField(idx, orgf);
                f.setValue(line[orgf.id]);
            }
        }
    }
    /**
     * 指定行のデータを更新する.
     * 行編集後の更新用.
     * @param line 行.
     * @param rowData 行のみのデータ.
     */
    updateRowData(line, rowData) {
        for (let i = 0; i < this.fields.length; i++) {
            const orgf = this.fields[i];
            if (orgf != undefined) {
                const f = this.getRowField(line, orgf);
                f.setValue(rowData[orgf.id]);
            }
        }
    }
    /**
     * テーブルに対するテータ設定を行います。
     * @param formData フォームのデータ。
     */
    setFormData(formData) {
        const list = formData[this.id];
        this.setSortMark();
        this.setTableData(list);
        this.tableData = list;
    }
    /**
     * 各行の背景色を設定します。
     */
    resetBackgroundColor() {
        const fsel = 'input[type="text"],input[type="password"],textarea,select';
        //
        this.find('tbody tr:even').removeClass('oddTr');
        this.find('tbody tr:even').find(fsel).removeClass('oddTr');
        this.find('tbody tr:even td').removeClass('oddTr');
        //
        this.find('tbody tr:even').addClass('evenTr');
        this.find('tbody tr:even').find(fsel).addClass('evenTr');
        this.find('tbody tr:even td').addClass('evenTr');
        //
        this.find('tbody tr:odd').removeClass('evenTr');
        this.find('tbody tr:odd').find(fsel).removeClass('evenTr');
        this.find('tbody tr:odd td').removeClass('evenTr');
        //
        this.find('tbody tr:odd').addClass('oddTr');
        this.find('tbody tr:odd').find(fsel).addClass('oddTr');
        this.find('tbody tr:odd td').addClass('oddTr');
    }
    /**
     * 行追加時に呼び出されるメソッドです。
     *
     * @param rowid 設定する行のID('tableid[idx]'形式)。
     */
    onAddTr(rowid) {
        //		logger.log("onAddTr(" + rowid + ")");
        void rowid;
    }
    /**
     * テーブルに対するテータ設定を行います。
     * @param list テーブルデータ。
     */
    setTableData(list) {
        this.tableData = list;
        if (list != null) {
            this.find('tbody').empty();
            // 表の行を追加.
            for (let i = 0; i < list.length; i++) {
                this.addTr();
            }
            // 表のデータを追加.
            for (let i = 0; i < list.length; i++) {
                const e = list[i];
                if (e !== undefined) {
                    this.setRowData(i, e);
                    this.onAddTr(this.id + '[' + i + ']');
                }
            }
            this.resetBackgroundColor();
        }
    }
    /**
     * テーブルに保存されているデータを取得します。
     * @return テーブルデータ。
     */
    getTableData() {
        const list = [];
        for (let r = 0; r < this.getRowCount(); r++) {
            const m = {};
            for (let c = 0; c < this.fieldList.length; c++) {
                const f = this.getRowField(r, this.fieldList[c].id);
                m[this.fieldList[c].id] = f.getValue();
            }
            list.push(m);
        }
        return list;
    }
    /**
     * テーブルのバリデーションを行います。
     * @returns バリデーション結果。
     */
    validate() {
        const result = [];
        for (let i = 0;; i++) {
            let flg = false;
            for (let f = 0; f < this.fields.length; f++) {
                const field = this.fields[f];
                if (field !== undefined) {
                    const fld = this.getRowField(i, field);
                    if (fld.get().length > 0) {
                        flg = true;
                        const e = fld.validate();
                        if (e != null) {
                            result.push(e);
                        }
                    }
                }
            }
            if (!flg) {
                break;
            }
        }
        return result;
    }
    /**
     * テーブルの指定行をロック/アンロックします。
     * @param line 指定行インデックス。
     * @param lk ロック指定。
     * @returns 指定行が存在する場合true。
     */
    lockRow(line, lk) {
        let flg = false;
        for (let f = 0; f < this.fields.length; f++) {
            const field = this.fields[f];
            if (field !== undefined) {
                const fld = this.getRowField(line, field);
                if (fld.get().length > 0) {
                    flg = true;
                    fld.lock(lk);
                }
            }
        }
        return flg;
    }
    /**
     * テーブル内のフィールドをロック/アンロックします。
     * @param lk ロックする場合true.
     */
    lockFields(lk) {
        for (let i = 0;; i++) {
            const flg = this.lockRow(i, lk);
            if (!flg) {
                break;
            }
        }
    }
    /**
     * 指定フィールドと同じ行のフィールドを取得します。
     * @param f 指定フィールドに対応したjQueryオブジェクトまたはFieldオブジェクト。
     * @param tid 取得するフィールドID.
     * @return 見つけた要素のjQueryオブジェクトまたはFieldオブジェクト。
     * <pre>
     * fで指定されたフィールドと同じ行にある、tidをもつ要素を取得します。
     * </pre>
     */
    getSameRowField(f, tid) {
        if (f instanceof jQuery) {
            const jqf = f;
            const id = jqf.attr(this.getIdAttribute()) ?? '';
            const rid = id.replace(/\]\..+$/, '].' + tid);
            return this.get(rid);
        }
        else {
            const fld = f;
            const rid = fld.id.replace(/\]\..+$/, '].' + tid);
            return this.getComponent(rid);
        }
    }
    /**
     * 指定された要素の行インデックスを取得します。
     * @param f フィールドを示す情報。jQuery or Field or String(フィールドID)。
     * @returns 行インデックス。
     */
    getRowIndex(f) {
        let id;
        if (f instanceof jQuery) {
            const jqf = f;
            id = jqf.attr(this.getIdAttribute()) ?? '';
        }
        else if (f instanceof Field) {
            const fld = f;
            id = fld.id;
        }
        else {
            const str = f;
            id = str;
        }
        const sp = id.split(/[\[\]]/);
        return parseInt(sp[1] ?? '', 10);
    }
    /**
     * 必須マークを設定します。
     */
    setRequiredMark() {
        // FIXME: editableテーブルのsetRequiredMarkを移動すべきか検討する。
    }
    /**
     * 指定行の指定フィールドをもつtd要素を取得します。
     * @param row 行。
     * @param id フィールドID。
     * @returns td要素。
     */
    getTd(row, id) {
        const fid = this.id + '[' + row + '].' + id;
        return this.get(fid).parents('td:first');
    }
    /**
     * 指定されたフィールドの同じ値のものをまとめます。
     * @param id フィールドID。
     */
    setRowSpan(id) {
        if (this.tableData != null) {
            let v0 = null;
            let rowspan = 1;
            let startrow = 0;
            for (let i = 0; i < this.tableData.length; i++) {
                const v = this.tableData[i][id];
                logger.log('v=' + v);
                if (v !== v0) {
                    this.getTd(startrow, id).prop('rowspan', rowspan);
                    v0 = v;
                    rowspan = 1;
                    startrow = i;
                }
                else {
                    rowspan++;
                    this.getTd(i, id).remove();
                }
            }
            this.getTd(startrow, id).prop('rowspan', rowspan);
        }
    }
    /**
     * テーブルの行数を取得します。
     * @returns テーブルの行数。
     */
    getRowCount() {
        const n = this.find('tbody>tr').length;
        return n;
    }
}
