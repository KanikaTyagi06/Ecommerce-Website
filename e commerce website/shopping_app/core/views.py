from django.shortcuts import render

# Create your views here.
def index(request):
    return render(request,'core/index.html')
def shop(request):
    return render(request,'core/shop.html')
def category(request):
    return render(request,'core/category.html')
def contact(request):
    return render(request,'core/contact.html')