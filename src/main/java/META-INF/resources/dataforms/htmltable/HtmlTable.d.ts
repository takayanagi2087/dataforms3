/**
 * @fileOverview {@link HtmlTable}クラスを記述したファイルです。
 */
import { WebComponent } from '../controller/WebComponent.js';
import { Field } from '../field/base/Field.js';
import { ValidationError } from '../validator/ValidationError.js';
type TableRowData = Record<string, any>;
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
 * @prop fields {Array} fieldListのクラス情報を元に作成した、Fieldクラスのインスタンスです。
 *
 */
export declare class HtmlTable extends WebComponent {
    fields: Field[];
    trLine: string;
    tableData: TableRowData[] | null;
    columnWidthList: number[];
    tableWidth: number;
    fieldList: any[];
    fixedColumns: number;
    fixedWidth: number | null;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HtmlTableから派生したクラスかどうかを判定します。
     * @return HtmlTableから派生したクラスの場合true。
     */
    isHtmlTable(): boolean;
    /**
     * HTMLテーブルを初期化します。
     *
     */
    init(): void;
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * Wheelイベント処理。
     * カラム固定を使用した場合、マウスホイールでのスクロールで
     * テーブルが崩れる現象が発生することがある。
     * このイベント処理は何もしないが、この処理を入れることで
     * テーブルが崩れることが防止できた。
     * @param ev イベント情報。
     */
    onWheel(ev: Event): void;
    /**
     * 所有コンポーネントのインスタンスを取得します。
     * テーブル中のフィールドのインスタンスは行情報を持たないものをthis.fieldsに保持しています。
     * 指定されたidが"tableid[0].fieldid"の形式で行情報が指定されていた場合、this.fields中の対応フィールドのコピーを作成し、
     * そのインスタンスのidを"tableid[0].fieldid"に設定したものを返します。
     * 指定されたidが"fieldid"の形式で行情報が指定されてない場合、this.fields中の対応フィールドを返します。
     * @param id 所有オブジェクトのID。
     * @returns 所有オブジェクトのインスタンス。
     */
    getComponent(id: string): WebComponent | null;
    /**
     * テーブル中のフィールドに対応したラベルを取得します。
     * @param field フィールド。
     * @returns ラベルのエレメント.
     */
    getLabelElement(field: Field): JQuery<HTMLElement> | null;
    /**
     * フィールドに対応したラベル文字列を取得します。
     * @param  field フィールド。
     * @returns ラベル文字列。
     */
    getLabel(field: Field): string | null;
    /**
     * フィールドの初期化を行います。
     *
     * @param fieldList フィールドリスト。
     *
     */
    initField(fieldList: any[]): void;
    /**
     * カラムソートイベントを設定します。
     */
    setColumnSortEvent(): void;
    /**
     * テーブルの各カラム幅を設定します。
     * @param tag "thead"または"tfoot"。
     * @param warray カラム幅の配列。
     * @param warrayAll カラム幅の配列(padding, borderを含めた幅)。
     */
    setColumnWidth(tag: string, warray: number[], warrayAll: number[]): void;
    /**
     * ヘッダのカラム幅を設定します。
     * @param warray カラム幅の配列。
     * @param  warrayAll カラム幅の配列(padding, borderを含めた幅)。
     */
    setHeaderColumnWidth(warray: number[], warrayAll: number[]): void;
    /**
     * フッタのカラム幅を設定します。
     * @param warray カラム幅の配列。
     * @param warrayAll カラム幅の配列(padding, borderを含めた幅)。
     */
    setFooterColumnWidth(warray: number[], warrayAll: number[]): void;
    /**
     * thead,tfoot用の固定カラム設定。
     * @param tr 設定するtrのjQueryオブジェクト。
     * @param cols 固定カラム数。
     * @param warray カラム幅の配列。
     */
    lockColumn(tr: JQuery<HTMLElement>, cols: number, warray: number[]): void;
    /**
     * thead用の固定カラム設定。
     * @param tr 設定するtrのjQueryオブジェクト。
     * @param cols 固定カラム数。
     * @param warray カラム幅の配列。
     */
    setTheadFixedColumn(tr: JQuery<HTMLElement>, cols: number, warray: number[]): void;
    /**
     * tbody用の固定カラム設定。
     * @param tr 設定するtrのjQueryオブジェクト。
     * @param cols 固定カラム数。
     * @param warray カラム幅の配列。
     */
    setTbodyFixedColumn(tr: JQuery<HTMLElement>, cols: number, warray: number[]): void;
    /**
     * tfoot用の固定カラム設定。
     * @param tr 設定するtrのjQueryオブジェクト。
     * @param cols 固定カラム数。
     * @param warray カラム幅の配列。
     */
    setTfootFixedColumn(tr: JQuery<HTMLElement>, cols: number, warray: number[]): void;
    /**
     * 固定カラムを設定する。
     * @param col 固定カラム数。
     * @param warray カラム幅の配列。
     */
    setFixedColumn(cols: number, warray: number[]): void;
    /**
     * 指定されたカラムの幅を取得します。
     * @param col カラムのjQueryオブジェクト。
     */
    getColumnWidth(col: JQuery<HTMLElement>): number;
    /**
     * 固定カラム幅に対応したカラム数を計算します。
     */
    private calcFixedColumns;
    /**
     * 固定カラム用のスタイル設定を行います。
     */
    private setFixedColumnStyle;
    /**
     * カラムにソートマークを設定する。
     */
    private setSortMark;
    /**
     * ソート状態を変更する。
     * @param col ラベルのエレメント.l
     */
    protected changeSortMark(col: JQuery<HTMLElement>): void;
    /**
     * ソート対象フィールドのリストを取得します。
     * @returns ソート対象フィールドのリスト。
     */
    protected getSortFieldList(): Field[];
    /**
     * カラムのソート設定に応じて、リストをソートします。
     *
     * @param list ソートするリスト。
     * @returns ソート結果。
     */
    sort<T extends TableRowData>(list: T[]): T[];
    /**
     * カラムの設定に従った、ソートされたリストを取得します。
     * @returns ソートされたリスト。
     */
    getSortedList(): TableRowData[];
    /**
     * ソートを行います。
     * @param co ラベルのエレメント。
     * @return ソート結果リスト。
     */
    sortTable(col: JQuery<HTMLElement>): Promise<TableRowData[]>;
    /**
     * テーブルをクリアします。
     */
    clear(): void;
    /**
     * テーブルのカラムフィールドを所得します。
     * テーブルの各カラムに割り当てられたフィールドクラスのインスタンスを取得します。
     * このフィールドをgetRowFieldに渡すことにより、行を限定したフィールドを取得することができます。
     * @param id フィールドID。
     * @returns テーブルのカラムフィールド。
     */
    getColumnField(id: string): Field | null;
    /**
     * 指定行のフィールドを取得します。
     * @param idx 指定行。
     * @param fobj フィールドIDまたはカラムフィールド。
     * @returns フィールド。
     */
    getRowField(idx: number, fobj: string | Field): Field;
    /**
     * 行を追加します。
     *
     */
    addTr(l?: number | null): number;
    /**
     * 指定行のデータを設定します。
     * @param idx 行。
     * @param line フォームデータ。
     */
    setRowData(idx: number, line: TableRowData): void;
    /**
     * 指定行のデータを更新する.
     * 行編集後の更新用.
     * @param line 行.
     * @param rowData 行のみのデータ.
     */
    updateRowData(line: number, rowData: TableRowData): void;
    /**
     * テーブルに対するテータ設定を行います。
     * @param formData フォームのデータ。
     */
    setFormData(formData: any): void;
    /**
     * 各行の背景色を設定します。
     */
    resetBackgroundColor(): void;
    /**
     * 行追加時に呼び出されるメソッドです。
     *
     * @param rowid 設定する行のID('tableid[idx]'形式)。
     */
    onAddTr(rowid: string): void;
    /**
     * テーブルに対するテータ設定を行います。
     * @param list テーブルデータ。
     */
    setTableData(list: TableRowData[] | null): void;
    /**
     * テーブルに保存されているデータを取得します。
     * @return テーブルデータ。
     */
    getTableData(): TableRowData[];
    /**
     * テーブルのバリデーションを行います。
     * @returns バリデーション結果。
     */
    validate(): ValidationError[];
    /**
     * テーブルの指定行をロック/アンロックします。
     * @param line 指定行インデックス。
     * @param lk ロック指定。
     * @returns 指定行が存在する場合true。
     */
    lockRow(line: number, lk: boolean): boolean;
    /**
     * テーブル内のフィールドをロック/アンロックします。
     * @param lk ロックする場合true.
     */
    lockFields(lk: boolean): void;
    /**
     * 指定フィールドと同じ行のフィールドを取得します。
     * @param f 指定フィールドに対応したjQueryオブジェクトまたはFieldオブジェクト。
     * @param tid 取得するフィールドID.
     * @return 見つけた要素のjQueryオブジェクトまたはFieldオブジェクト。
     * <pre>
     * fで指定されたフィールドと同じ行にある、tidをもつ要素を取得します。
     * </pre>
     */
    getSameRowField(f: JQuery<HTMLElement> | Field, tid: string): any;
    /**
     * 指定された要素の行インデックスを取得します。
     * @param f フィールドを示す情報。jQuery or Field or String(フィールドID)。
     * @returns 行インデックス。
     */
    getRowIndex(f: JQuery<HTMLElement> | Field | string): number;
    /**
     * 必須マークを設定します。
     */
    setRequiredMark(): void;
    /**
     * 指定行の指定フィールドをもつtd要素を取得します。
     * @param row 行。
     * @param id フィールドID。
     * @returns td要素。
     */
    getTd(row: number, id: string): JQuery<HTMLElement>;
    /**
     * 指定されたフィールドの同じ値のものをまとめます。
     * @param id フィールドID。
     */
    setRowSpan(id: string): void;
    /**
     * テーブルの行数を取得します。
     * @returns テーブルの行数。
     */
    getRowCount(): number;
}
export {};
//# sourceMappingURL=HtmlTable.d.ts.map