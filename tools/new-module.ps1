param(
    [string]$Module
)

$lower = $Module.Substring(0,1).ToLower() + $Module.Substring(1)

New-Item -ItemType Directory -Force ".\src\components\dialogs" | Out-Null

$files = @(
".\src\pages\$Module.jsx",
".\src\services\$lower`Service.js",
".\src\controllers\$lower`Controller.js",
".\src\store\$lower`Store.js",
".\src\components\tables\$Module`Table.jsx",
".\src\components\cards\$Module`Stats.jsx"
)

foreach($f in $files){

    if(!(Test-Path $f)){

        New-Item -ItemType File -Path $f | Out-Null

        Write-Host "Created $f"

    }

}
