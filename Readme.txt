عشان تعمل user بس يبقا الرول بتاع ادمن عشان يدخلك علي الداشبورد
1-اعمل ف التيرمنال php artisan migrate
2-بعد كدا ادخل app/providers/AppServiceProvider وفك التهييش اللي معمول علي كود public function boot
3-اعمل  php artisan migrate تاني
4-روح علي phpmyadmin وغيرالرول من customerالي admin 


بس وشكرا ليك وهتعرف تاخد صلاحيات الادمن لما تسجل بالبيانات 
'name' =>Admin User
'email' => admin@dern-support.com
'password' =>admin12345

