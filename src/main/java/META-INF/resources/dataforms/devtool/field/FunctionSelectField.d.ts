/**
 * @fileOverview FunctionSelectFieldクラスを記述したファイルです。
 */
import { SingleSelectField } from '../../field/common/SingleSelectField.js';
/**
 * @class FunctionSelectField
 * 機能フィールドクラス。
 * <pre>
 * </pre>
 * @extends SingleSelectField
 */
export declare class FunctionSelectField extends SingleSelectField {
    /**
     * パッケージオプション。
     */
    packageOption: string[];
    /**
     * パッケージ名を展開するフィールドIDを取得します。
     */
    packageFieldId: string[];
    /**
     * Path, Packageマップ。
     */
    pathPackageMap: Record<string, string>;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 機能を変更したタイミングで、パッケージ名を設定します。
     * </pre>
     */
    attach(): void;
    /**
     * パッケージ名称を設定します。
     * @param jq パッケージ名を設定するフィールド。
     */
    setPackageName(jq: JQuery): void;
    /**
     * パッケージ名から機能を設定します。
     * @param packageName パッケージ名。
     */
    selectPackage(packageName: string | null): void;
}
//# sourceMappingURL=FunctionSelectField.d.ts.map