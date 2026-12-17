package jp.dataforms.fw.field.upload;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import jakarta.servlet.http.Part;

/**
 * 複数ファイルアップロードフィールド。
 * <pre>
 * パフォーマンスを考慮し、複数のファイルを自動的に登録する処理を実装していません。
 * Form#convertToServerDataメソッドでPostされたパラメータを処理すると、
 * このフィールドの値はnullになります。
 * MultiFileUploadField#getPartListメソッドにPostされたパラメータを渡すと、
 * アップロードされたファイルのリストを取得することができます。
 * そのリストをもとに独自に処理を実装してください。
 * </pre>
 */
public class MultiUploadField extends UploadField {

	/**
	 * コンストラクタ。
	 * @param fieldId
	 */
	public MultiUploadField(String fieldId) {
		super(fieldId);
		this.setEnableReceiver(true);
	}
	
	@Override
	public void init() throws Exception {
		super.init();
		this.setAdditionalHtml(this.getPage().getPageFramePath() + "/MultiUploadField.html");
	}
	
	/**
	 * 複数のファイルはUploadFileに変換できないため、常にnullを返す。
	 * @return 常にnull。
	 */
	@Override
	public UploadFile getValue() {
		return null;
	}
	
	/**
	 * アップロードされたファイルリストを取得します。
	 * このメソッドで取得できたPartのリストを独自のロジックで処理してください。
	 * @param p POSTされたパラメータ。
	 * @return アップロードファイルリスト。
	 */
	@SuppressWarnings("unchecked")
	public List<Part> getPartList(final Map<String, Object> p) {
		List<Part> ret = new ArrayList<Part>();
		Object obj = p.get(this.getId());
		if (obj instanceof Part) {
			ret.add((Part) obj);
		} else if (obj instanceof List) {
			ret = (List<Part>) obj;
		}
		return ret;
	}
}
