/**
 * @fileOverview {@link ImageField}クラスを記述したファイルです。
 */
import { FileField } from './FileField.js';
/**
 * @class ImageField
 * 画像ファイルアップロードフィールドクラス。
 * @extends FileField
 * @deprecated UploadFieldに移行してください。
 */
export declare class ImageField extends FileField {
    thumbnailWidth: number;
    thumbnailHeight: number;
    reducedThumbnail: boolean;
    private downloadUrl;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 削除チェックボックス、ダウンロードリンクなどの設定を行います。
     * </pre>
     */
    attach(): void;
    /**
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld: JQuery): void;
    /**
     * 削除チェックボックスの処理を行います。
     */
    delFile(): void;
    /**
     * 画像ファイル指定時のprevie表示。
     * @param inputFile ファイルフィールド。
     * @param thumb サムネイル。
     */
    previewImage(inputFile: JQuery, thumb: JQuery): void;
    /**
     * 指定されたURLの画像を表示します。
     * @param img イメージ。
     */
    showImage(img: any): void;
    /**
     * ファイルフィールドに付随する各種コンポーネントを配置します。
     * @param comp ファイルフィールド。
     */
    addElements(comp: JQuery): void;
    /**
     * 値を設定します。
     *
     * @param value 値。
     */
    setValue(value: any): void;
}
//# sourceMappingURL=ImageField.d.ts.map