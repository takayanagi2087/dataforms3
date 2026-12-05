/**
 * @fileOverview {@link DaoAndPageGeneratorEditForm}クラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
import { ValidationError } from '../../../validator/ValidationError.js';
/**
 * @class DaoAndPageGeneratorEditForm
 *
 * @extends EditForm
 */
export declare class DaoAndPageGeneratorEditForm extends EditForm {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * ページ動作の変更時の処理。
     */
    protected onChangePagePattern(): void;
    /**
     * Form名称を更新します。
     * @param pc ページクラス名フィールド。
     */
    protected onUpdateClassName(pc: JQuery<HTMLElement>): void;
    /**
     *ページタイプの変更処理。
     * @param ev イベント情報。
     */
    protected onChangePageType(ev: Event | JQuery.TriggeredEvent | null): void;
    /**
     * フォームのパッケージを設定する。
     * @param jq イベントが発生した要素。
     */
    protected setPackageName(jq: JQuery<HTMLElement>): void;
    /**
     * 一覧問合せフィールド設定。
     */
    protected onListQueryButton(): void;
    /**
     * 編集問合せフィールド設定。
     */
    protected onEditQueryButton(): void;
    /**
     * フィールドのデフォルト設定を取得する。
     * @param cls クラス名。
     * @param cfgid 設定情報フィールドID。
     */
    private getFieldInfo;
    /**
     * 複数レコード問合せテーブルのフィールド情報取得処理。
     * @param cls クラス名。
     * @param mtbl 複数レコード問合せテーブル。
     * @param idx 行インデックス。
     * @param cfgid 設定情報フィールドID。
     */
    private getFieldInfo2;
    /**
     * フィールドのデフォルト設定を取得する。
     * @param id フィールドID。
     */
    getFieldConfig(id: string): void;
    /**
     * 各フィールドにデータを設定します。
     * <pre>
     * 新規モードの場合、削除ボタンを隠します。
     * </pre>
     * @param data フォームデータ.
     *
     */
    setFormData(data: Record<string, unknown>): void;
    /**
     * フィールド設定ボタンの処理。
     */
    onFieldButton(ev: JQuery.TriggeredEvent): void;
    /**
     * フォームのバリデーション。
     * <pre>
     * フォーム内のフィールド関連チェックを実装します。
     * </pre>
     */
    validateForm(): ValidationError[];
}
//# sourceMappingURL=DaoAndPageGeneratorEditForm.d.ts.map