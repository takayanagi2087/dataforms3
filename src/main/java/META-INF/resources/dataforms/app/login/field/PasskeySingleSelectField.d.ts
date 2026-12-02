/**
 * @fileOverview {@link PasskeySingleSelectField}クラスを記述したファイルです。
 */
import { SingleSelectField } from '../../../field/common/SingleSelectField.js';
/**
 * @class PasskeySingleSelectField
 *
 * @extends SingleSelectField
 */
export declare class PasskeySingleSelectField extends SingleSelectField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * サーバーからパスキーのリストを取得します。
     * @param loginId ログインID。
     */
    getPasskeyList(loginId: string): Promise<void>;
}
//# sourceMappingURL=PasskeySingleSelectField.d.ts.map