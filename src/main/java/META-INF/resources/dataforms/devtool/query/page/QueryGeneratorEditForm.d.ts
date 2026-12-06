/**
 * @fileOverview {@link QueryGeneratorEditForm}クラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
interface JoinConditionRow {
    joinCondition: string;
}
interface JoinConditionData {
    joinTableList: JoinConditionRow[];
}
/**
 * @class QueryGeneratorEditForm
 *
 * @extends EditForm
 */
export declare class QueryGeneratorEditForm extends EditForm {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * フィールドのクリアを行います。
     */
    private clearField;
    /**
     * 参照フィールドID変更時の処理。
     * @param ev イベント情報。
     */
    private onChangeRefFieldId;
    /**
     * 参照フィールドID変更時の処理 行インデックス指定版。
     * @param rowIndex 行インデックス。
     */
    private onChangeRefFieldIdRow;
    /**
     * 出力フィールドリストのタイプ変更時の処理。
     * @param ev イベント情報。
     */
    private onChangeFuncFieldClassName;
    /**
     * 日付日時フィールド設定関数。
     * @param rowIndex 行インデックス。
     * @param fclass フィールドクラス。
     */
    private doDateFunctionFieldDialog;
    /**
     * 日付日時フィールド設定関数。
     * @param rowIndex 行インデックス。
     */
    private doSqlFieldDialog;
    /**
     * 各種OptionDialogの動作。
     * @param ev イベント情報。
     */
    private doOptionDialog;
    /**
     * フィールドの選択処理。
     */
    private selectField;
    /**
     * フィールド選択ボタンの状態の設定。
     */
    private setSelectButtonStatus;
    /**
     * テーブル構造を元に戻す。
     * @param ev イベント情報。
     */
    lockStructer(ev: JQuery.TriggeredEvent): Promise<void>;
    /**
     * パッケージ名から機能を設定します。
     * @param sel 機能選択肢のid。
     * @param pkg パッケージ名。
     */
    setFunctionSelect(sel: string, pkg: string): void;
    /**
     * 結合条件を取得する。
     */
    getJoinCondition(): Promise<unknown>;
    /**
     * フォームに対してデータを設定します。
     * @param data 設定するデータ。
     */
    setFormData(data: Record<string, any>): Promise<void>;
    /**
     * 選択フラグの取得。
     */
    getSelFlag(): Record<string, string>;
    /**
     * 選択フラグの再設定。
     */
    setSelFlag(selmap: Record<string, string>): void;
    /**
     * フィールドリストを取得します。
     */
    getFieldList(): Promise<void>;
    /**
     * テーブルクラス入力時のフィールドリスト取得。
     * @param f 更新されたフィールド。
     */
    onCalc(f: JQuery<HTMLElement> | null): void;
    /**
     * 指定されたJOINテーブルの結合時要件を表示します。
     * @param table HTMLテーブルのインスタンス。
     * @param list 結合条件リスト。
     */
    private setJoinConditionToTable;
    /**
     * 結合条件を表示します。
     * @param data データ。
     */
    setJoinCondition(data: JoinConditionData): void;
    /**
     * 保存ボタンのイベント処理を行います。
     * <pre>
     * 対応するFormのsaveメソッドを呼び出し、保存処理を行います。
     * ファイルアップロードフィールドもサーバーに送信されます。
     * </pre>
     */
    save(): Promise<void>;
}
export {};
//# sourceMappingURL=QueryGeneratorEditForm.d.ts.map