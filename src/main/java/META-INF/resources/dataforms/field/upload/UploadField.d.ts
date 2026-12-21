/**
 * @fileOverview {@link UploadField}クラスを記述したファイルです。
 */
import { ValidationError } from '../../validator/ValidationError.js';
import { Field } from '../base/Field.js';
export type UploadFile = {
    fileName: string;
    size: string | number;
    downloadParameter: string | null;
    url?: string | null;
};
/**
 * @class UploadField
 * ファイルフィールドクラス。
 * <pre>
 * 各種ファイルフィールドの基底クラスです。
 * </pre>
 * @extends Field
 */
export declare class UploadField extends Field<UploadFile | null, UploadFile | null> {
    additionalHtmlText: string | null;
    enableReceiver: boolean;
    contentTypeList: Array<any>;
    preview: boolean;
    thumbnailWidth: number | null;
    thumbnailHeight: number | null;
    videoPlayerWidth: number | null;
    videoPlayerHeight: number | null;
    audioPlayerWidth: number | null;
    audioPlayerHeight: number | null;
    private downloadUrl;
    private downloadParameter;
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
     * サムネイルのイベントを設定します。
     */
    private setupThumbnailEvent;
    /**
     * サムネイルの設定を行います。
     */
    protected setupThumbnail(): void;
    /**
     * ビデオプレーヤーの設定を行います。
     */
    protected setupVideoPlayer(): void;
    /**
     * ビデオプレーヤーの設定を行います。
     */
    protected setupAudioPlayer(): void;
    /**
     * プレーヤーのイベントを設定します。
     * @param player プレーヤー。
     */
    protected setupPlayerEvent(player: JQuery): void;
    /**
     * ダウンロード中のファイルを削除します。
     * @param player プレーヤー。
     */
    protected deleteDownloadingFile(player: JQuery): Promise<void>;
    /**
     * 指定されたURLの画像を表示します。
     * @param img イメージ。
     */
    protected showImage(img: UploadFile | null): void;
    /**
     * ファイルフィールドに付随する各種コンポーネントを配置します。
     * @param comp ファイルフィールド。
     */
    protected addElements(comp: JQuery): void;
    /**
     * 画像ファイル指定時のprevie表示。
     * @param inputFile ファイルフィールド。
     * @param thumb サムネイル。
     */
    protected previewImage(inputFile: JQuery, thumb: JQuery): Promise<void>;
    /**
     * プレビューを非表示にします。
     */
    protected hideAllPreview(): void;
    /**
     * ローカルファイルのプレビューを設定します。
     * <pre>
     * 画像ファイルの場合はそのサムネイルを設定。
     * 動画、音声の場合はそのプレーヤーを表示します。
     * </pre>
     * @param fld ファイルフィールド。
     * @param filename ファイル名。
     */
    protected setLocalFilePreview(fld: JQuery, filename: string): void;
    /**
     * サーバー画像のサムネイルを設定します。
     * @param value ファイル情報。
     */
    protected setServerImageThumbnail(value: UploadFile | null): void;
    /**
     * ダウンロードURLを取得します。
     * @param value ファイル情報。
     */
    getDownloadUrl(value: UploadFile): string;
    /**
     * サーバーファイルのプレビューを設定します。
     * @param value ファイル情報。
     */
    setServerFilePreview(value: UploadFile | null): void;
    /**
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld: JQuery): void;
    /**
     * 指定されたファイル名に対応するContent-Typeを取得します。
     * @param fn ファイル名。
     * @returns Content-Type。
     */
    getContentType(fn: string): string | null;
    /**
     * 削除チェックボックスの処理を行います。
     */
    delFile(): void;
    /**
     * 削除チェックボックスを表示します。
     */
    protected showDelCheckbox(): void;
    /**
     * 削除チェックボックスを隠します。
     */
    protected hideDelCheckbox(): void;
    /**
     * 値を設定します。
     *
     * @param value 値。
     */
    setValue(value: UploadFile | null): void;
    /**
     * 選択肢されているファイルサイズを取得します。
     * @return 選択肢されているファイルサイズ。
     */
    private getFileSize;
    /**
     * 値を取得します。
     * @return 値。
     *
     * FIXME: 戻り値を UploadFileValue | nullにすべき。
     */
    getValue(): UploadFile | null;
    /**
     * フィールドの検証を行ないます。
     * <pre>
     * 各フィールドのバリデータを呼び出します。
     * 追加のチェックが必要な場合、このメソッドをオーバーライドします。
     * </pre>
     * @returns 検証結果。問題が発生しなければnullを返します。
     */
    validate(): ValidationError | null;
    /**
     * ビデオプレーヤーを取得します。
     * @returns ビデオプレーヤー。
     */
    getVideoPlayer(): JQuery;
    /**
     * 音声プレーヤーを取得します。
     * @returns 音声プレーヤー。
     */
    getAudioPlayer(): JQuery;
}
//# sourceMappingURL=UploadField.d.ts.map