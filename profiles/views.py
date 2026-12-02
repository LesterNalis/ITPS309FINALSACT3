from django.contrib import messages
from django.shortcuts import redirect, render
from .forms import ProfilePictureForm
from .models import Profile

def profile(request):
    profile, _ = Profile.objects.get_or_create(pk=1)
    return render(request, 'profiles/profile.html', {'profile': profile})


def upload_profile_picture(request):
    profile, _ = Profile.objects.get_or_create(pk=1)
    if request.method == 'POST':
        form = ProfilePictureForm(request.POST, request.FILES, instance=profile)
        if form.is_valid():
            form.save()
            messages.success(request, 'Your profile picture has been updated.')
        else:
            messages.error(request, 'Choose a valid image file to update your profile picture.')
    return redirect('profile')
