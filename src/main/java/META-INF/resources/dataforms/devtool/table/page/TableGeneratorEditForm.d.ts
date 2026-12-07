/**
 * @fileOverview {@link TableGeneratorEditForm}クラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
/**
 * @class TableGeneratorEditForm
 *
 * @extends EditForm
 */
export declare class TableGeneratorEditForm extends EditForm {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 機能変更時のパッケージ設定。
     */
    onChangeFunction(): void;
    /**
     * インポート関連フィールドの表示。
     */
    showImportField(): void;
    /**
     * インポート情報をフォームに設定します。
     * @param data インポートデータ。
     */
    setTableInfo(data: Record<string, any>): void;
    /**
     * インポート関連フィールドの表示。
     */
    importTable(): Promise<void>;
    /**
     * 編集モードにします。
     * <pre>
     * 各フィールドを編集可能状態にします。
     * </pre>
     */
    toEditMode(): void;
    /**
     * 確認モードにします。
     * <pre>
     * 各フィールドを編集可能状態にします。
     * </pre>
     */
    toConfirmMode(): void;
    /**
     * 計算イベント処理を行います。
     * <pre>
     * 計算イベントフィールドが更新された場合、このメソッドが呼び出されます。
     * データ入力時の自動計算が必要な場合このメソッドをオーバーライドしてください。
     * </pre>
     * @param element イベントが発生した要素。
     */
    onCalc(element: JQuery<HTMLElement> | null): void;
    /**
     * フィールドクラスの計算イベント処理を行います。
     * @param element イベントが発生した要素。
     */
    onCalcClass(element: JQuery<HTMLElement>): Promise<void>;
    /**
     * 親クラスの計算イベント処理を行います。
     * @param element イベントが発生した要素。
     */
    onCalcSuperClass(element: JQuery<HTMLElement>): Promise<void>;
    /**
     * テーブル定義書を作成します。
     */
    print(): Promise<void>;
}
//# sourceMappingURL=TableGeneratorEditForm.d.ts.map