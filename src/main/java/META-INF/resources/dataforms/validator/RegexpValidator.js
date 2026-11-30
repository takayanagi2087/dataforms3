/**
 * @fileoverview {@link RegexpValidator}クラスを記述したファイルです。
 */
import { FieldValidator } from "./FieldValidator.js";
/**
 * 正規表現パターンバリデータ。
 *
 * @extends FieldValidator
 */
export class RegexpValidator extends FieldValidator {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * バリデーションを行ないます。
     * @param v 値。
     * @returns バリデーション結果。
     */
    validate(v) {
        if (v == null) {
            return true;
        }
        if (this.isBlank(v)) {
            return true;
        }
        let regex;
        if (this.multiline || this.caseInsensitive || this.dotAll) {
            let flags = "";
            if (this.multiline) {
                flags += "m";
            }
            if (this.caseInsensitive) {
                flags += "i";
            }
            if (this.dotAll) {
                flags += "s";
            }
            logger.log("flags=" + flags);
            logger.log("pattern=" + this.pattern);
            regex = new RegExp(this.pattern, flags);
        }
        else {
            logger.log("pattern=" + this.pattern);
            regex = new RegExp(this.pattern);
        }
        return regex.test(v);
    }
}
