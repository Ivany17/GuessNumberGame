var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

int? secretNumber = null;

app.MapGet("/guess", (int number) =>
{
    if (secretNumber == null)
    {
        secretNumber = new Random().Next(1, 101);
    }
    if (number == secretNumber)
    {
        return $"{number} is correct!";
    }
    else if (number > secretNumber)
    {
        return $"Less than {number}!";
    }
    else
    {
        return $"More than {number}!";
    }
});

app.MapGet("/reset", () =>
{
    secretNumber = null;
    return "Game reset";
});

app.Run();
