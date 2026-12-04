/**
 * @fileOverview TableInfoFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class TableInfoForm
 * テーブル情報フォームクラス。
 * <pre>
 * テーブル情報を表示するためのフォームです。
 * </pre>
 * @extends Form
 */
export declare class TableInfoForm extends Form {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントフォームとの対応付けを行います。
     *
     */
    attach(): void;
    /**
     * フォームデータの設定を行います。
     * @param formData フォームデータ。
     */
    setFormData(formData: any): void;
    /**
     * クエリ結果リストのクラス情報を更新します。
     * @param result クラス情報。
     */
    updateTableInfo(result: any): void;
    /**
     * DBテーブルの初期化を行います。
     */
    initTable(): Promise<void>;
    /**
     * DBテーブルの削除を行います。
     */
    dropTable(): Promise<void>;
    /**
     * DBテーブルの再構築を行います。
     */
    updateTable(): Promise<void>;
}
//# sourceMappingURL=TableInfoForm.d.ts.map