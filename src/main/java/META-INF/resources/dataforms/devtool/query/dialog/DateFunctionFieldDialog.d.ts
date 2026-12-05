/**
 * @fileOverview {@link ExtractDialog}クラスを記述したファイルです。
 */
import { OkCancelDialog } from '../../../dialog/okcancel/OkCancelDialog.js';
/**
 * @class ExtractDialog
 *
 * @extends OkCancelDialog
 */
export declare class DateFunctionFieldDialog extends OkCancelDialog {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * モーダル表示処理。
     * @param p パラメータ。
     * @return 入力結果。
     */
    doModal(p: any): Promise<Record<string, unknown> | null>;
}
//# sourceMappingURL=DateFunctionFieldDialog.d.ts.map