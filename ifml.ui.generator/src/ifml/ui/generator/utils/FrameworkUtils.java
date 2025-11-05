package ifml.ui.generator.utils;

import java.util.Arrays;
import java.util.Map;

public class FrameworkUtils {
	static final Map<String, String> FRAMEWORK_SELECTION = Map.of(
		    "React", "react", 
		    "React Native", "reactnative"
	);
	
	public static String[] getFrameworkSelection() {
		String[] templateKeys = FRAMEWORK_SELECTION.keySet().toArray(new String[FRAMEWORK_SELECTION.size()]);
		Arrays.sort(templateKeys);
		return templateKeys;
	}
	
	public static String getValue(String selectedKey) {
		return FRAMEWORK_SELECTION.get(selectedKey);
	}
}
