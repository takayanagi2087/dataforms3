/**
 * @fileOverview DeveloperEditFormクラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
/**
 * @class DeveloperEditForm
 *
 * @extends EditForm
 */
export declare class DeveloperEditForm extends EditForm {
    /**
     * ユーザー情報の初期化データがあるかどうか ?
     */
    userInfoDataExists: boolean;
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * フォームデータを設定します。
     */
    setFormData(data: Record<string, unknown>): void;
    /**
     * フォームのチェックを行います。
     * @return バリデーション結果。
     */
    validate(): boolean;
}
//# sourceMappingURL=DeveloperEditForm.d.ts.map