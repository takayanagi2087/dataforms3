/**
 * @fileOverview {@link MasterSingleSelectField}クラスを記述したファイルです。
 */
'use strict';
import { SingleSelectField } from './SingleSelectField.js';
/**
 * @class MasterSingleSelectField
 *
 * @extends SingleSelectField
 */
export class MasterSingleSelectField extends SingleSelectField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
}
