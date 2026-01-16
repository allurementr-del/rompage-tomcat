package rom.config;

import lombok.extern.slf4j.Slf4j;

import java.io.UnsupportedEncodingException;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Date;

@Slf4j
public class DefaultUtil {
	public String strEuckr(String str){
		String euckr = "";
		if(str == null){
			str = "-";
		}
		try {
			euckr = new String(str.getBytes("8859_1"),"EUC-KR");						
		} catch (UnsupportedEncodingException e) {
			e.printStackTrace();
		}		
		return euckr;
	}
	
	public void checkAge(){
		Date currentTime = new Date();
		SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd");
		String time = sdf.format(currentTime);
		
		String cusno = "8803202";
		String yycusno = "";
		
		if(Integer.parseInt(cusno.substring(6,7))>2){
			yycusno = "20"+cusno.substring(0,6);
		}else{
			yycusno = "19"+cusno.substring(0,6);
		}
		
		int year = Integer.parseInt(time.substring(0,4)) - Integer.parseInt(yycusno.substring(0,4)) -1;
		int month = Integer.parseInt(time.substring(4,6)) - Integer.parseInt(yycusno.substring(4,6));
		int day = Integer.parseInt(yycusno.substring(6,8)) - Integer.parseInt(time.substring(6,8));
		if(month >= 0){
			if(day <= 0){ //생일지남
				year = Integer.parseInt(time.substring(0,4)) - Integer.parseInt(yycusno.substring(0,4));
			}
		}
		//result year
	}

	public String formattedDate(String date) {
		if (date == null) {
			return "";
		}
		DateTimeFormatter inputFormat = DateTimeFormatter.ofPattern("yyyy-MM-dd");
		DateTimeFormatter outputFormat = DateTimeFormatter.ofPattern("yyyy-MM");
		LocalDate start = LocalDate.parse(date, inputFormat);
		String formatted = start.format(outputFormat);
		return formatted;
	}

	public String monthsBetween(String start, String end) {
		log.debug("start : "+start);
		log.debug("end : "+end);
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

		LocalDate startDate = LocalDate.parse(start, formatter);
		LocalDate endDate = LocalDate.parse(end, formatter);

		long months = ChronoUnit.MONTHS.between(startDate.withDayOfMonth(1), endDate.withDayOfMonth(1));

		log.debug(months + "개월");

		return months+"개월";
	}

	public String formatPhoneNumber(String phone) {
		if (phone != null && phone.length() == 11) {
			return phone.substring(0, 3) + "-" +
					phone.substring(3, 7) + "-" +
					phone.substring(7, 11);
		} else {
			return phone;
		}
	}
}
